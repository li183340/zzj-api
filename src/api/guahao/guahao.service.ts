import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HosGuahao } from './entities/guahao.entity';
import * as moment from 'moment'
import uselogs from 'src/util/log'
import { HosGuahaoYb } from './entities/guahao_yb.entity'
import { WechatService } from '../wechat/wechat.service';
import { HisService } from '../his/his.service';
@Injectable()
export class GuahaoService {
  constructor(
    @InjectRepository(HosGuahaoYb, 'zzj') private readonly hosguahaoybRepository: Repository<HosGuahaoYb>,
    @InjectRepository(HosGuahao, 'zzj') private readonly hosguahaorepository: Repository<HosGuahao>,
    private readonly wechatService: WechatService,
    private readonly hisService: HisService
  ) { }

  /** 前端 hisYBJsRequest 可能是对象或已序列化字符串 */
  private stringifyHisRequest(payload: unknown): string {
    if (payload == null || payload === '') return ''
    if (typeof payload === 'string') return payload
    return JSON.stringify(payload)
  }

  async create(reqJson) {
    try {
      const guahao = new HosGuahao()
      guahao.patientName = reqJson.patientName
      guahao.patientId = reqJson.patientId
      guahao.deptCode = reqJson.deptCode
      guahao.deptName = reqJson.deptName
      guahao.deptAddress = reqJson.deptAddress
      guahao.doctorCode = reqJson.doctorCode
      guahao.doctorName = reqJson.doctorName
      guahao.ghDate = reqJson.ghDate
      guahao.ghTime = reqJson.ghTime
      guahao.Fee = reqJson.Fee
      guahao.type = reqJson.type
      guahao.typeName = reqJson.typeName
      guahao.terminalNo = reqJson.terminalNo
      guahao.create_time = moment().format('YYYY-MM-DD HH:mm:ss')
      guahao.outTradeNo = reqJson.type == '2' ?`ZZJYBGH${moment().format('YYYYMMDDHHmmss')}${reqJson.patientId}` : `ZZJGH${moment().format('YYYYMMDDHHmmss')}${reqJson.patientId}`
      guahao.status = 10
     
      await this.hosguahaorepository.save(guahao)

      if (reqJson.type == '1') {
        if (reqJson.isYjs) {
          return { response: { response: '锁号错误' }, ok: false }
        } else {
          //现金订单
          let payParmas = {
            //暂时没接口参数
            description: "挂号",
            attach: "ZZJGh",
            totalFee: guahao.Fee,
            outTradeNo: guahao.outTradeNo

          }
          const info = await this.wechatService.nativepay(payParmas)
          if (info.ok) {
            guahao.status = 8
            await this.hosguahaorepository.save(guahao)
            return { response: { response: { id: guahao.id, outTradeNo: guahao.outTradeNo, pay: info.response } }, ok: true }
          } else {
            guahao.status = 7
            await this.hosguahaorepository.save(guahao)
            return { response: { response: info.response }, ok: false }
          }
        }
      } else {
        if (reqJson.isYjs) {
          //医保订单
          return { response: { response: '锁号错误' }, ok: false }
        } else {
          // 医保/非现金：与 payquery case 6 衔接，需为「支付中」否则首调 payquery 会落到状态错误
          guahao.status = 6
          await this.hosguahaorepository.save(guahao)
          return { response: { response: { id: guahao.id, outTradeNo: guahao.outTradeNo } }, ok: true }
        }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async createGhYb(reqJson) {
    try {
      const guahao = await this.hosguahaorepository.findOne({ where: { id: reqJson.id } })
      if (!guahao) {
        return { response: { response: '订单不存在' }, ok: false }
      }
      if(guahao.type=='2' && guahao.status==6){
        guahao.YBFee = reqJson.YBFee
        guahao.type="3"
        guahao.typeName="医保+现金"
        let payParams = {
          //暂时无数据
          description: "挂号",
          attach: "ZZJGh",
          totalFee: (Number(guahao.Fee) - Number(guahao.YBFee)).toFixed(2),
          outTradeNo: guahao.outTradeNo
        }
        const payinfo = await this.wechatService.nativepay(payParams)
        if (payinfo.ok) {
          guahao.status = 8
          await this.hosguahaorepository.save(guahao)
          return { response: { response: { id: guahao.id, outTradeNo: guahao.outTradeNo, pay: payinfo.response } }, ok: true }
        } else {
          guahao.status = 7
          await this.hosguahaorepository.save(guahao)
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
      const guahao = await this.hosguahaorepository.findOne({ where: { id: reqJson.id } })
      if (!guahao) {
        return { response: { response: '订单不存在' }, ok: false }
      }
      if (guahao.type == '1') {
        switch (guahao.status) {
          case 8:
            guahao.hisJsRequest = JSON.stringify(reqJson.hisJsRequest)
            guahao.status = 6
            await this.hosguahaorepository.save(guahao)
            return { response: { response: '未支付' }, ok: true }
            break
          case 6:
            const query = await this.wechatService.query({ outTradeNo: guahao.outTradeNo })
            if (query.ok) {
              if (query.response?.trade_state == 'SUCCESS') {
                const gh = await this.gh(guahao.outTradeNo, query.response.success_time)
                return gh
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
            return { response: { response: JSON.parse(guahao.hisJsResponse) }, ok: true }
          default:
            return { response: { response: '状态错误' }, ok: false }
            break
        }
      } else if (guahao.type == '2') {
        switch (guahao.status) {
          case 6: {
            const jsReq = this.stringifyHisRequest(reqJson.hisYBJsRequest)
            if (!jsReq) {
              return { response: { response: 'hisYBJsRequest 为空' }, ok: false }
            }
            guahao.hisYBJsRequest = jsReq
            await this.hosguahaorepository.save(guahao)
            const gh = await this.gh(guahao.outTradeNo, moment().format('YYYY-MM-DD HH:mm:ss'))
            return gh
          }
          default:
            return { response: { response: '状态错误' }, ok: false }
        }
      } else if (guahao.type == '3') {
        //医保+现金订单
        switch (guahao.status) {
          case 8: {
            const jsReq = this.stringifyHisRequest(reqJson.hisYBJsRequest)
            if (!jsReq) {
              return { response: { response: 'hisYBJsRequest 为空' }, ok: false }
            }
            guahao.hisYBJsRequest = jsReq
            guahao.status = 6
            await this.hosguahaorepository.save(guahao)
            return { response: { response: '未支付' }, ok: true }
          }
          case 6: {
            const query = await this.wechatService.query({ outTradeNo: guahao.outTradeNo })
            if (query.ok) {
              if (query.response?.trade_state == 'SUCCESS') {
                const gh = await this.gh(guahao.outTradeNo, query.response.success_time)
                return gh
              } else {
                return { response: { response: '未支付' }, ok: true }
              }
            } else {
              return { response: { response: '未支付' }, ok: true }
            }
          }
          case 5:
            return { response: { response: '请求his中' }, ok: true }
          case 0:
            return { response: { response: JSON.parse(guahao.hisYBJsResponse) }, ok: true }
          default:
            return { response: { response: '状态错误' }, ok: false }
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
      const guahao = await this.hosguahaorepository.findOne({ where: { id: reqJson.id } })
      if (!guahao) {
        return { response: { response: '订单不存在' }, ok: false }
      } else {
        if (guahao.status == 6) {
          guahao.status = 5
          guahao.pay_time = moment().format('YYYY-MM-DD HH:mm:ss')
          guahao.outTradeNo = reqJson.outTradeNo
          guahao.hisJsRequest = JSON.stringify(reqJson.hisJsRequest)
          await this.hosguahaorepository.save(guahao)

          const his = await this.hisService.his(reqJson.hisJsRequest)
          guahao.hisJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            guahao.status = 0
            await this.hosguahaorepository.save(guahao)
            return { response: { response: his.response }, ok: true }
          } else {
            guahao.status = 4
            await this.hosguahaorepository.save(guahao)
            return { response: { response: his.response }, ok: false }
          }
        } else if (guahao.status == 5) {
          return { response: { response: '请求his中' }, ok: true }
        } else {
          return { response: { response: '状态错误' }, ok: false }
        }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async gh(outTradeNo, paytime) {
    try {
      const guahao = await this.hosguahaorepository.findOne({ where: { outTradeNo: outTradeNo } })
      if (guahao.status == 6) {
        guahao.pay_time = paytime
        guahao.status = 5
        await this.hosguahaorepository.save(guahao)

        if (guahao.type == '1') {
          //纯现金
          const his = await this.hisService.his(JSON.parse(guahao.hisJsRequest))
          guahao.hisJsResponse = JSON.stringify(his.response)

          if (his.ok) {
            guahao.status = 0
            await this.hosguahaorepository.save(guahao)
            return { response: { response: his.response }, ok: true }
          } else {
            guahao.status = 4
            let refundParams = {
              //暂时无数据
              patientId: guahao.patientId,
              patientName: guahao.patientName,
              outRefundNo: guahao.outTradeNo,
              reason: '退款',
              refundAmount: guahao.Fee,
              totalAmount: guahao.Fee,
              outTradeNo: guahao.outTradeNo,
              operator:"自动冲正",
            }
            const refund = await this.wechatService.refund(refundParams)
            if (refund.ok) {
              guahao.status = 2
              await this.hosguahaorepository.save(guahao)
              return { response: { response: his.response }, ok: false }
            } else {
              await this.hosguahaorepository.save(guahao)
              return { response: { response: his.response }, ok: false }
            }
          }
        } else if (guahao.type == '2') {
          // 纯医保：payquery 写入 hisYBJsRequest（regAccountB），勿读 hisYBYjsRequest
          const reqStr = guahao.hisYBJsRequest 
          if (!reqStr) {
            return { response: { response: '医保结算入参为空' }, ok: false }
          }
          const his = await this.hisService.his(JSON.parse(reqStr))
          guahao.hisYBJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            guahao.status = 0
            await this.hosguahaorepository.save(guahao)
            return { response: { response: his.response }, ok: true }
          } else {
            guahao.status = 2
            await this.hosguahaorepository.save(guahao)
            return { response: { response: his.response }, ok: false }
          }
        } else {
          //医保+现金
          const his = await this.hisService.his(JSON.parse(guahao.hisYBJsRequest))
          guahao.hisYBJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            guahao.status = 0
            await this.hosguahaorepository.save(guahao)
            return { response: { response: his.response }, ok: true }
          } else {
            guahao.status = 4
            let refundParams = {
              //暂时无数据
              patientId: guahao.patientId,
              patientName: guahao.patientName,
              outRefundNo: guahao.outTradeNo,
              reason: '退款',
              refundAmount: (Number(guahao.Fee) - Number(guahao.YBFee)).toFixed(2),
              totalAmount: (Number(guahao.Fee) - Number(guahao.YBFee)).toFixed(2),
              outTradeNo: guahao.outTradeNo,
              operator:"自动冲正",
            }
            const refund = await this.wechatService.refund(refundParams)
            if (refund.ok) {
              guahao.status = 2
              await this.hosguahaorepository.save(guahao)
              return { response: { response: his.response }, ok: false }
            } else {
              await this.hosguahaorepository.save(guahao)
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
      const guahaoyb = await this.hosguahaoybRepository.findOne({ where: { guahaoId: reqJson.guahaoId } }) || new HosGuahaoYb()
      guahaoyb.patinfo = JSON.stringify(reqJson.patinfo)
      guahaoyb.guahaoId = reqJson.guahaoId
      switch (reqJson.type) {
        case '1101':
          guahaoyb.request1101 = JSON.stringify(reqJson.request1101)
          guahaoyb.response1101 = JSON.stringify(reqJson.response1101)
            ; break
        case '2201':
          guahaoyb.request2201 = JSON.stringify(reqJson.request2201)
          guahaoyb.response2201 = JSON.stringify(reqJson.response2201)
            ; break
        case '2203A':
          guahaoyb.request2203A = JSON.stringify(reqJson.request2203A)
          guahaoyb.response2203A = JSON.stringify(reqJson.response2203A)
            ; break
        case '2204':
          guahaoyb.request2204 = JSON.stringify(reqJson.request2204)
          guahaoyb.response2204 = JSON.stringify(reqJson.response2204)
            ; break
        case '2206A':
          guahaoyb.request2206A = JSON.stringify(reqJson.request2206A)
          guahaoyb.response2206A = JSON.stringify(reqJson.response2206A)
            ; break
        case '2207A':
          guahaoyb.request2207A = JSON.stringify(reqJson.request2207A)
          guahaoyb.response2207A = JSON.stringify(reqJson.response2207A)
            ; break
      }
      await this.hosguahaoybRepository.save(guahaoyb)

      return { response: { response: '操作成功' }, ok: true }


    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

}
