import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { Wechat_refund_record } from './entities/wechat_refund_record.entity'
import { Wechat_Bill } from './entities/wechat_bill.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between } from 'typeorm';
import { Cron, Interval } from '@nestjs/schedule';
import { WECHAT_PAY_MANAGER } from 'nest-wechatpay-node-v3'
import WxPay from 'wechatpay-node-v3'
import stringRandom from "string-random"
import { createHash } from 'crypto'
import * as dotenv from 'dotenv'
import * as moment from 'moment'
import { axiosPost, axiosGet, axiosPostPay, axiosGetPay } from 'src/util/request'
import uselogs from 'src/util/log'
import { RedisService } from 'src/yunwei/redis/redis.service';
import { RefundDto } from './dto/refund.dto';

dotenv.config({ path: ".wechat" })

@Injectable()
export class WechatService {
  constructor(
    @InjectRepository(Wechat_refund_record, "zzj") private readonly refundRepository: Repository<Wechat_refund_record>,
    @Inject(WECHAT_PAY_MANAGER) private wxpay: WxPay,
    private readonly redisService: RedisService,
  ) {
  }



  async nativepay(params) {
    try {
        const host = "https://api.mch.weixin.qq.com/v3/pay/partner/transactions/native";
        const url = "/v3/pay/partner/transactions/native";
        const payV3Params = {
            sp_appid: `${process.env.WECHAT_SP_APPID}`,
            sub_appid: `${process.env.WECHAT_SUB_APPID}`,
            sp_mchid: `${process.env.WECHAT_SP_MCHID}`,
            sub_mchid: `${process.env.WECHAT_SUB_MCHID}`,
            description: params.description,
            attach: params.attach,
            notify_url: process.env.WECHAT_PAYNOTIFY,
            amount: {
                "total": Math.round(params.totalFee * 100),
                "currency": "CNY"
            },
            out_trade_no: params.outTradeNo,
        };
        const nonce_str = stringRandom(32)
        const timestamp = parseInt(+new Date() / 1000 + '').toString();
        const signature = this.wxpay.getSignature('POST', nonce_str, timestamp, url, payV3Params);
        let authorization = `${'WECHATPAY2-SHA256-RSA2048'} mchid="${process.env.WECHAT_SP_MCHID}",serial_no="${process.env.WECHAT_SERIAL_NO}",nonce_str="${nonce_str}",timestamp="${timestamp}",signature="${signature}"`;
        let response = await axiosPostPay(host, { Authorization: authorization, "Wechatpay-Serial": process.env.WECHAT_PUB_KEY_ID }, payV3Params);
        uselogs.uselogswechat('支付参数：', { params: payV3Params, Authorization: authorization });
        uselogs.uselogswechat('请求支付返回：', response);
        uselogs.uselogswechat('分割', '--------------------------------------------------------------------------');
        if (Object.keys(response).length) {
            return { response: response, ok: true };
        }
        else {
            return { response: response, ok: false };
        }
    }
    catch (err) {
      uselogs.uselogswechat('native支付err：', err.toString());
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------');
        return { response: err.toString(), ok: false };
    }
}
 

  


  // 查单
  async query(params: { outTradeNo: string }) {
    try {
      const nonce_str = stringRandom(32) // 随机字符串
      const timestamp = parseInt(+new Date() / 1000 + '').toString() // 时间戳 秒
      let url = `/v3/pay/partner/transactions/out-trade-no/${params.outTradeNo}?sp_mchid=${process.env.WECHAT_SP_MCHID}&sub_mchid=${process.env.WECHAT_SUB_MCHID}`
      let str = `GET\n${url}\n${timestamp}\n${nonce_str}\n\n`
      let signature = this.wxpay.sha256WithRsa(str)
      let authorization = `${'WECHATPAY2-SHA256-RSA2048'} mchid="${process.env.WECHAT_SP_MCHID}",serial_no="${process.env.WECHAT_SERIAL_NO}",nonce_str="${nonce_str}",timestamp="${timestamp}",signature="${signature}"`

      const response: any = await axiosGetPay(`https://api.mch.weixin.qq.com/v3/pay/partner/transactions/out-trade-no/${params.outTradeNo}?sp_mchid=${process.env.WECHAT_SP_MCHID}&sub_mchid=${process.env.WECHAT_SUB_MCHID}`, { Authorization: authorization , "Wechatpay-Serial": process.env.WECHAT_PUB_KEY_ID }, "")
      uselogs.uselogswechat('查单参数：', params)
      uselogs.uselogswechat('查单返回：', response)
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      return { response: response, ok: true }
    } catch (err) {
      uselogs.uselogswechat('查单err：', err.toString())
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      return { response: err.toString(), ok: false }
    }
  }

  // 关单
  async closepay(params: { outTradeNo: string }) {
    try {
      let closepayParams = {
        sp_mchid: process.env.WECHAT_SP_MCHID,
        sub_mchid: process.env.WECHAT_SUB_MCHID
      }
      const nonce_str = stringRandom(32), // 随机字符串
        timestamp = parseInt(+new Date() / 1000 + '').toString(), // 时间戳 秒
        url = `/v3/pay/partner/transactions/out-trade-no/${params.outTradeNo}/close`
      let str = `POST\n${url}\n${timestamp}\n${nonce_str}\n${JSON.stringify(closepayParams)}\n`
      let signature = this.wxpay.sha256WithRsa(str)
      let authorization = `${'WECHATPAY2-SHA256-RSA2048'} mchid="${process.env.WECHAT_SP_MCHID}",serial_no="${process.env.WECHAT_SERIAL_NO}",nonce_str="${nonce_str}",timestamp="${timestamp}",signature="${signature}"`
      const response: any = await axiosPostPay(`https://api.mch.weixin.qq.com/v3/pay/partner/transactions/out-trade-no/${params.outTradeNo}/close`, { Authorization: authorization, "Wechatpay-Serial": process.env.WECHAT_PUB_KEY_ID  }, closepayParams)
      uselogs.uselogswechat(`关单参数：`, params)
      uselogs.uselogswechat(`关单返回：`, response)
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      return { response: response, ok: true }
    } catch (err) {
      uselogs.uselogswechat(`关单err：`, err.toString())
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      return { response: err.toString(), ok: false }
    }

  }

  // 退款
  async refund(params: RefundDto) {
    try {
      let refundParams = {
        out_trade_no: params.outTradeNo,
        sub_mchid: process.env.WECHAT_SUB_MCHID,
        out_refund_no: params.outRefundNo,
        reason: params.reason,
        notify_url: process.env.WECHAT_REFUNDNOTIFY,
        amount: {
          refund: Math.round(+params.refundAmount * 100),
          total: Math.round(+params.totalAmount * 100),
          currency: 'CNY',
        },
      }
      const nonce_str = stringRandom(32), // 随机字符串
        timestamp = parseInt(+new Date() / 1000 + '').toString(), // 时间戳 秒
        url = `/v3/refund/domestic/refunds`
      let str = `POST\n${url}\n${timestamp}\n${nonce_str}\n${JSON.stringify(refundParams)}\n`
      let signature = this.wxpay.sha256WithRsa(str)
      let authorization = `${'WECHATPAY2-SHA256-RSA2048'} mchid="${process.env.WECHAT_SP_MCHID}",serial_no="${process.env.WECHAT_SERIAL_NO}",nonce_str="${nonce_str}",timestamp="${timestamp}",signature="${signature}"`
      let wxpayrefund = new Wechat_refund_record()
      wxpayrefund.operator = params.operator
      wxpayrefund.outTradeNo = params.outTradeNo
      wxpayrefund.outRefundNo = params.outRefundNo
      wxpayrefund.patientId = params.patientId
      wxpayrefund.patientName = params.patientName
      wxpayrefund.reason = params.reason
      wxpayrefund.refundAmount = params.refundAmount
      wxpayrefund.totalAmount = params.totalAmount
      wxpayrefund.status = 2
      wxpayrefund.create_time = moment().format('YYYY-MM-DD HH:mm:ss')
      await this.refundRepository.save(wxpayrefund)

      const refundResponse: any = await axiosPostPay('https://api.mch.weixin.qq.com/v3/refund/domestic/refunds', { Authorization: authorization , "Wechatpay-Serial": process.env.WECHAT_PUB_KEY_ID }, refundParams)
      uselogs.uselogswechat('退款入参：', params)
      uselogs.uselogswechat('退款返回：', refundResponse)
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')

      if (refundResponse.status == "SUCCESS") {
        return { response: { response: '已退款' }, ok: true }
      } else if (refundResponse.status == "PROCESSING") {
        return { response: { response: '退款处理中' }, ok: true }
      } else {
        return { response: { response: refundResponse }, ok: false }
      }
    } catch (err) {
      uselogs.uselogswechat('退款err：', err.toString())
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async queryRefund(params: { outRefundNo: string }) {
    try {
      const nonce_str = stringRandom(32) // 随机字符串
      const timestamp = parseInt(+new Date() / 1000 + '').toString() // 时间戳 秒
      let url = `/v3/refund/domestic/refunds/${params.outRefundNo}?sub_mchid=${process.env.WECHAT_SUB_MCHID}`
      let str = `GET\n${url}\n${timestamp}\n${nonce_str}\n\n`
      let signature = this.wxpay.sha256WithRsa(str)
      let authorization = `${'WECHATPAY2-SHA256-RSA2048'} mchid="${process.env.WECHAT_SP_MCHID}",serial_no="${process.env.WECHAT_SERIAL_NO}",nonce_str="${nonce_str}",timestamp="${timestamp}",signature="${signature}"`

      const queryRefundResponse: any = await axiosGetPay(`https://api.mch.weixin.qq.com/v3/refund/domestic/refunds/${params.outRefundNo}?sub_mchid=${process.env.WECHAT_SUB_MCHID}`, { Authorization: authorization , "Wechatpay-Serial": process.env.WECHAT_PUB_KEY_ID }, "")
      uselogs.uselogswechat('退款查单参数：', params)
      uselogs.uselogswechat('退款查单返回：', queryRefundResponse)
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      let refundRepository = await this.refundRepository.findOne({ where: { outTradeNo: queryRefundResponse.out_trade_no } })
      if (refundRepository) {
        //微信公众号这边的
        if (queryRefundResponse.status == 'SUCCESS') {
          refundRepository.status = 0
          await this.refundRepository.save(refundRepository)
          return { response: { response: "退款成功" }, ok: true }
        } else if (queryRefundResponse.status == 'PROCESSING') {
          return { response: { response: "处理中" }, ok: false }
        } else {
          refundRepository.status = 1
          await this.refundRepository.save(refundRepository)
          return { response: { response: "退款失败" }, ok: false }
        }
      } else {
        //自助机那边的
        if (queryRefundResponse.status == 'SUCCESS') {
          return { response: { response: "退款成功" }, ok: true }
        } else if (queryRefundResponse.status == 'PROCESSING') {
          return { response: { response: "处理中" }, ok: false }
        } else {
          return { response: { response: "退款失败" }, ok: false }
        }
      }

    } catch (err) {
      uselogs.uselogswechat('退款查单err：', err.toString())
      uselogs.uselogswechat('分割', '--------------------------------------------------------------------------')
      return { response: { response: err.toString() }, ok: false }
    }

  }
}









