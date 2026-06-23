import { Inject, Injectable, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HosZyyj } from './entities/zyyj.entity';
import { HisService } from '../his/his.service';
import * as moment from 'moment'
import uselogs from 'src/util/log'
import { WechatService } from '../wechat/wechat.service';
@Injectable()
export class ZyyjService {
  constructor(
    private readonly wechatService: WechatService,  
    private readonly hisService: HisService,
    @InjectRepository(HosZyyj, 'zzj') private readonly hoszyyjRepository: Repository<HosZyyj>,
  ) { }

  async create(reqJson) {
    try {
      const zyyj = new HosZyyj()
      zyyj.patientName = reqJson.patientName
      zyyj.patientId = reqJson.patientId
      zyyj.deptCode = reqJson.deptCode
      zyyj.deptName = reqJson.deptName
      zyyj.doctorCode = reqJson.doctorCode
      zyyj.doctorName = reqJson.doctorName
      zyyj.visitId = reqJson.visitId
      zyyj.zyh = reqJson.zyh
      zyyj.Fee = reqJson.Fee
      zyyj.type = reqJson.type
      zyyj.typeName = reqJson.typeName
      zyyj.hisYjsRequest = JSON.stringify(reqJson.hisYjsRequest)
      zyyj.outTradeNo = `ZZJZyyj${moment().format('YYYYMMDDHHmmss')}${reqJson.patientId}`
      zyyj.status = 10
      zyyj.terminalNo = reqJson.terminalNo
      zyyj.create_time = moment().format('YYYY-MM-DD HH:mm:ss')
      await this.hoszyyjRepository.save(zyyj)
      if (reqJson.type == '1') {
        let payParmas = {
          description: "住院预交",
          attach: "ZZJZyyj",
          totalFee: zyyj.Fee,
          outTradeNo: zyyj.outTradeNo
        }
        const info = await this.wechatService.nativepay(payParmas)
        if (info.ok) {
          zyyj.status = 8
          await this.hoszyyjRepository.save(zyyj)
          return { response: { response: { id: zyyj.id, outTradeNo: zyyj.outTradeNo, pay: info.response } }, ok: true }
        } else {
          zyyj.status = 7
          await this.hoszyyjRepository.save(zyyj)
          return { response: { response: info.response }, ok: false }
        }
        
      }else{
          // 医保/非现金：与 payquery case 6 衔接，需为「支付中」否则首调 payquery 会落到状态错误
          zyyj.status = 6
          await this.hoszyyjRepository.save(zyyj)
          return { response: { response: { id: zyyj.id, outTradeNo: zyyj.outTradeNo } }, ok: true }
        
      }
        
    }
    catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async payquery(reqJson) {
    try {
      const zyyj = await this.hoszyyjRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
      if (!zyyj) {
        return { response: { response: '订单不存在' }, ok: false }
      }
      switch (zyyj.status) {
        case 8:
          zyyj.hisJsRequest = JSON.stringify(reqJson.hisJsRequest)
          zyyj.status = 6
          await this.hoszyyjRepository.save(zyyj)
          return { response: { response: '未支付' }, ok: true }
          break
        case 6:
          const query = await this.wechatService.query({ outTradeNo: zyyj.outTradeNo })
          if (query.ok) {
            if (query.response?.trade_state == 'SUCCESS') {
              const zyy = await this.zy(zyyj.outTradeNo, query.response.success_time)
              return zyy
            } else {
              return { response: { response: '未支付' }, ok: true }
            }
          } else {
            return { response: { response: '未支付' }, ok: true }
          }
          break;
        case 5:
          return { response: { response: '请求his中' }, ok: true }
          break;
        case 0:
          return { response: { response: JSON.parse(zyyj.hisJsResponse) }, ok: true }
          break;
        default:
          return { response: { response: '状态错误' }, ok: false }
          break;
      }
    }
    catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async paybank(reqJson) {
    try {
      const zyyj = await this.hoszyyjRepository.findOne({ where: { id: reqJson.id } })
      if (!zyyj) {
        return { response: { response: '订单不存在' }, ok: false }
      } else {
        if (zyyj.status == 6) {
          zyyj.status = 5
          zyyj.pay_time = moment().format('YYYY-MM-DD HH:mm:ss')
          zyyj.outTradeNo = reqJson.outTradeNo
          zyyj.hisJsRequest = JSON.stringify(reqJson.hisJsRequest)
          await this.hoszyyjRepository.save(zyyj)

          const his = await this.hisService.his(reqJson.hisJsRequest)
          zyyj.hisJsResponse = JSON.stringify(his.response)
          if (his.ok) {
            zyyj.status = 0
            await this.hoszyyjRepository.save(zyyj)
            return { response: { response: his.response }, ok: true }
          } else {
            zyyj.status = 4
            await this.hoszyyjRepository.save(zyyj)
            return { response: { response: his.response }, ok: false }
          }
        } else if (zyyj.status == 5) {
          return { response: { response: '请求his中' }, ok: true }
        } else {
          return { response: { response: '状态错误' }, ok: false }
        }
      }


    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }



  async zy(outTradeNo, paytime) {
    try {
      const zyyj = await this.hoszyyjRepository.findOne({ where: { outTradeNo: outTradeNo } })
      if (zyyj.status == 6) {
        zyyj.status = 5
        zyyj.pay_time = paytime
        await this.hoszyyjRepository.save(zyyj)
        const his = await this.hisService.his(JSON.parse(zyyj.hisJsRequest))
        zyyj.hisJsResponse = JSON.stringify(his.response)
        if (his.ok) {
          zyyj.status = 0
          await this.hoszyyjRepository.save(zyyj)
          return { response: { response: his.response }, ok: true }
        } else {
          let refundParams = {
            patientId: zyyj.patientId,
            patientName: zyyj.patientName,
            outRefundNo: zyyj.outTradeNo,
            reason: '退款',
            refundAmount: zyyj.Fee,
            totalAmount: zyyj.Fee,
            outTradeNo: zyyj.outTradeNo,
            operator:"自动冲正",
          }
          const refund = await this.wechatService.refund(refundParams)
          if (refund.ok) {
            zyyj.status = 2
            await this.hoszyyjRepository.save(zyyj)
            return { response: { response: refund.response }, ok: true }
          } else {
            zyyj.status = 4
            await this.hoszyyjRepository.save(zyyj)
            return { response: { response: his.response }, ok: false }
          }
        }
      } else if (zyyj.status == 5) {
        return { response: { response: '请求his中' }, ok: true }
      } else {
        return { response: { response: '状态错误' }, ok: false }
      }
    
    }
    catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
