import { Injectable, Inject, forwardRef } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HosMzjf } from './entities/mzjf.entity';
import { HisService } from '../his/his.service';
import * as moment from 'moment'
import uselogs from 'src/util/log'
import { HosMzjfYb } from './entities/mzjf_yb.entity';
import { WechatService } from '../wechat/wechat.service';

@Injectable()
export class MzjfService {
  constructor(
    @InjectRepository(HosMzjfYb, 'zzj') private readonly hosmzjfybRepository: Repository<HosMzjfYb>,
    @InjectRepository(HosMzjf, 'zzj') private readonly hosmzjfRepository: Repository<HosMzjf>,
    private readonly wechatService: WechatService,
    private readonly hisService: HisService
  ) { }

  private stringifyHisRequest(payload: unknown): string {
    if (payload == null || payload === '') return ''
    if (typeof payload === 'string') return payload
    return JSON.stringify(payload)
  }

  async create(reqJson) {
    try {
      const mzjf = new HosMzjf()
      mzjf.patientName = reqJson.patientName
      mzjf.patientId = reqJson.patientId
      mzjf.deptCode = reqJson.deptCode
      mzjf.deptName = reqJson.deptName
      mzjf.doctorCode = reqJson.doctorCode
      mzjf.doctorName = reqJson.doctorName
      mzjf.visitId = reqJson.visitId
      mzjf.no_list = reqJson.no_list
      mzjf.Fee = reqJson.Fee
      mzjf.type = reqJson.type
      mzjf.typeName = reqJson.typeName
      mzjf.terminalNo = reqJson.terminalNo
      mzjf.create_time = moment().format('YYYY-MM-DD HH:mm:ss')
      mzjf.outTradeNo = reqJson.type == '2'?`ZZJYBMZ${moment().format('YYYYMMDDHHmmss')}${reqJson.patientId}`:`ZZJMZ${moment().format('YYYYMMDDHHmmss')}${reqJson.patientId}`
      mzjf.hisYjsRequest = JSON.stringify(reqJson.hisYjsRequest)
      mzjf.status = 10

      await this.hosmzjfRepository.save(mzjf)


      if (reqJson.type == '1') {
        //现金订单
        if (reqJson.isYjs) {
          return { response: { response: '预结算错误' }, ok: false }
        } else {
          let payParams = {
            //暂无数据
            description: "门诊缴费",
            attach: "ZZJMZ",
            totalFee: mzjf.Fee,
            outTradeNo: mzjf.outTradeNo
          }
          const payinfo = await this.wechatService.nativepay(payParams)
          if (payinfo.ok) {
            mzjf.status = 8
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: { id: mzjf.id, outTradeNo: mzjf.outTradeNo, pay: payinfo.response } }, ok: true }
          } else {
            mzjf.status = 7
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: payinfo.response }, ok: false }
          }
        }
      } else {
        //医保订单
        if (reqJson.isYjs) {
          return { response: { response: '预结算错误' }, ok: false }
        } else {
          mzjf.status = 6
          await this.hosmzjfRepository.save(mzjf)
          return { response: { response: { id: mzjf.id, outTradeNo: mzjf.outTradeNo } }, ok: true }
        }
      }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async createMzjfYb(reqJson) {
    try {
      const mzjf = await this.hosmzjfRepository.findOne({ where: { id: reqJson.id } })
      if (!mzjf) {
        return { response: { response: '订单不存在' }, ok: false }
      }
      if(mzjf.type=='2' && mzjf.status==6){
        mzjf.YBFee = reqJson.YBFee
        mzjf.type="3"
        mzjf.typeName="医保+现金"
        let payParams = {
          //暂时无数据
          description: "门诊缴费",
          attach: "ZZJMZ",
          totalFee: (Number(mzjf.Fee) - Number(mzjf.YBFee)).toFixed(2),
          outTradeNo: mzjf.outTradeNo
        }
        const payinfo = await this.wechatService.nativepay(payParams)
        if (payinfo.ok) {
          mzjf.status = 8
          await this.hosmzjfRepository.save(mzjf)
          return { response: { response: { id: mzjf.id, outTradeNo: mzjf.outTradeNo, pay: payinfo.response } }, ok: true }
        } else {
          mzjf.status = 7
          await this.hosmzjfRepository.save(mzjf)
          return { response: { response: payinfo.response }, ok: false }
        }
      }else{
        return { response: { response: '订单状态错误' }, ok: false }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  

  async payquery(reqJson) {
    try {
      const mzjf = await this.hosmzjfRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
      if (!mzjf) {
        return { response: { response: '订单不存在' }, ok: false }
      }
      if (mzjf.type == '1') {
        switch (mzjf.status) {
          case 8:
            mzjf.hisJsRequest = JSON.stringify(reqJson.hisJsRequest)
            mzjf.status = 6
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: '未支付' }, ok: true }
            break
          case 6:
            const query = await this.wechatService.query({ outTradeNo: mzjf.outTradeNo })
            if (query.ok) {
              if (query.response?.trade_state == 'SUCCESS') {
                const mz = await this.mz(mzjf.outTradeNo, query.response.success_time)
                return mz
              } else {
                return { response: { response: '未支付' }, ok: true }
              }
            } else {
              return { response: { response: '未支付' }, ok: true }
            }
            break
          case 5:
            return { response: { response: '请求his中' }, ok: true }
            break
          case 0:
            return { response: { response: JSON.parse(mzjf.hisJsResponse) }, ok: true }
            break
          default:
            return { response: { response: '状态错误' }, ok: false }
            break
        }
      } else if (mzjf.type == '2') {
        switch (mzjf.status) {
          case 6: {
            const jsReq = this.stringifyHisRequest(reqJson.hisYBJsRequest)
            if (!jsReq) {
              return { response: { response: 'hisYBJsRequest 为空' }, ok: false }
            }
            mzjf.hisYBJsRequest = jsReq
            await this.hosmzjfRepository.save(mzjf)
            const mz = await this.mz(mzjf.outTradeNo, moment().format('YYYY-MM-DD HH:mm:ss'))
            return mz
          }
          default:
            return { response: { response: '状态错误' }, ok: false }
        }
      } else if (mzjf.type == '3') {
        //医保+现金订单
        switch (mzjf.status) {
          case 8:
            mzjf.hisYBJsRequest = JSON.stringify(reqJson.hisYBJsRequest)
            mzjf.status = 6
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: '未支付' }, ok: true }
            break
          case 6:
            const query = await this.wechatService.query({ outTradeNo: mzjf.outTradeNo })
            if (query.ok) {
              if (query.response?.trade_state == 'SUCCESS') {
                const mz = await this.mz(mzjf.outTradeNo, query.response.success_time)
                return mz
              } else {
                return { response: { response: '未支付' }, ok: true }
              }
            } else {
              return { response: { response: '未支付' }, ok: true }
            }
            break
          case 5:
            return { response: { response: '请求his中' }, ok: true }
            break
          case 0:
            return { response: { response: JSON.parse(mzjf.hisYBJsResponse) }, ok: true }
            break
          default:
            return { response: { response: '状态错误' }, ok: false }
            break
        }
      } else {
        return { response: { response: '类型错误' }, ok: false }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async paybank(reqJson) {
    try {
      const mzjf = await this.hosmzjfRepository.findOne({ where: { id: reqJson.id } })
      if (!mzjf) {
        return { response: { response: '订单不存在' }, ok: false }
      } else {
        if (mzjf.status == 6) {
          mzjf.status = 5
          mzjf.pay_time = moment().format('YYYY-MM-DD HH:mm:ss')
          mzjf.outTradeNo = reqJson.outTradeNo
          mzjf.hisJsRequest = JSON.stringify(reqJson.hisJsRequest)
          await this.hosmzjfRepository.save(mzjf)

          const his = await this.hisService.his(reqJson.hisJsRequest)
          mzjf.hisJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            mzjf.status = 0
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: his.response }, ok: true }
          } else {
            mzjf.status = 4
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: his.response }, ok: false }
          }
        } else if (mzjf.status == 5) {
          return { response: { response: '请求his中' }, ok: true }
        } else {
          return { response: { response: '状态错误' }, ok: false }
        }
      }


    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }



  async mz(outTradeNo, paytime) {
    try {
      const mzjf = await this.hosmzjfRepository.findOne({ where: { outTradeNo: outTradeNo } })
      if (!mzjf) {
        return { response: { response: '订单不存在' }, ok: false }
      }
      if (mzjf.status == 6) {
        mzjf.pay_time = paytime
        mzjf.status = 5
        await this.hosmzjfRepository.save(mzjf)

        if (mzjf.type == '1') {
          //纯现金
          const his = await this.hisService.his(JSON.parse(mzjf.hisJsRequest))
          mzjf.hisJsResponse = JSON.stringify(his.response)

          if (his.ok) {
            mzjf.status = 0
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: his.response }, ok: true }
          } else {
            mzjf.status = 4
            let refundParams = {
              //暂时无数据
              patientId: mzjf.patientId,
              patientName: mzjf.patientName,
              outRefundNo: mzjf.outTradeNo,
              reason: '退款',
              refundAmount: mzjf.Fee,
              totalAmount: mzjf.Fee,
              outTradeNo: mzjf.outTradeNo,
              operator:"自动冲正",
            }
            const refund = await this.wechatService.refund(refundParams)
            if (refund.ok) {
              mzjf.status = 2
              await this.hosmzjfRepository.save(mzjf)
              return { response: { response: his.response }, ok: false }
            } else {
              await this.hosmzjfRepository.save(mzjf)
              return { response: { response: his.response }, ok: false }
            }
          }
        } else if (mzjf.type == '2') {
          const reqStr = mzjf.hisYBJsRequest
          if (!reqStr) {
            return { response: { response: '医保结算入参为空' }, ok: false }
          }
          const his = await this.hisService.his(JSON.parse(reqStr))
          mzjf.hisYBJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            mzjf.status = 0
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: his.response }, ok: true }
          } else {
            mzjf.status = 2
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: his.response }, ok: false }
          }
        } else {
          //医保+现金
          const his = await this.hisService.his(JSON.parse(mzjf.hisYBJsRequest))
          mzjf.hisYBJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            mzjf.status = 0
            await this.hosmzjfRepository.save(mzjf)
            return { response: { response: his.response }, ok: true }
          } else {
            mzjf.status = 4
            let refundParams = {
              //暂时无数据
              patientId: mzjf.patientId,
              patientName: mzjf.patientName,
              outRefundNo: mzjf.outTradeNo,
              reason: '退款',
              refundAmount: (Number(mzjf.Fee) - Number(mzjf.YBFee)).toFixed(2),
              totalAmount: (Number(mzjf.Fee) - Number(mzjf.YBFee)).toFixed(2),
              outTradeNo: mzjf.outTradeNo,
              operator:"自动冲正",
            }
            const refund = await this.wechatService.refund(refundParams)
            if (refund.ok) {
              mzjf.status = 2
              await this.hosmzjfRepository.save(mzjf)
              return { response: { response: his.response }, ok: false }
            } else {
              await this.hosmzjfRepository.save(mzjf)
              return { response: { response: his.response }, ok: false }
            }
          }
        }
      } else {
        return { response: { response: '订单状态错误' }, ok: false }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async createYb(reqJson) {
    try {
      const mzjfyb = await this.hosmzjfybRepository.findOne({ where: { mzjfId: reqJson.mzjfId } }) || new HosMzjfYb()
      mzjfyb.patinfo = JSON.stringify(reqJson.patinfo)
      mzjfyb.mzjfId = reqJson.mzjfId
      switch (reqJson.type) {
        case '1101':
          mzjfyb.request1101 = JSON.stringify(reqJson.request1101)
          mzjfyb.response1101 = JSON.stringify(reqJson.response1101)
            ; break
        case '2201':
          mzjfyb.request2201 = JSON.stringify(reqJson.request2201)
          mzjfyb.response2201 = JSON.stringify(reqJson.response2201)
            ; break
        case '2203A':
          mzjfyb.request2203A = JSON.stringify(reqJson.request2203A)
          mzjfyb.response2203A = JSON.stringify(reqJson.response2203A)
            ; break
        case '2204':
          mzjfyb.request2204 = JSON.stringify(reqJson.request2204)
          mzjfyb.response2204 = JSON.stringify(reqJson.response2204)
            ; break
        case '2206A':
          mzjfyb.request2206A = JSON.stringify(reqJson.request2206A)
          mzjfyb.response2206A = JSON.stringify(reqJson.response2206A)
            ; break
        case '2207A':
          mzjfyb.request2207A = JSON.stringify(reqJson.request2207A)
          mzjfyb.response2207A = JSON.stringify(reqJson.response2207A)
            ; break
      }
      await this.hosmzjfybRepository.save(mzjfyb)

      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}