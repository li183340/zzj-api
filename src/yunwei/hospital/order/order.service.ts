import {
  Between,
  Repository,
} from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HosZyyj } from 'src/api/zyyj/entities/zyyj.entity';
import { HosGuahao } from 'src/api/guahao/entities/guahao.entity';
import { HosMzjf } from 'src/api/mzjf/entities/mzjf.entity';
import { RedisService } from '../../redis/redis.service';
import * as moment from 'moment'
import { axiosPost } from 'src/util/request';
import { HosMzjfYb } from 'src/api/mzjf/entities/mzjf_yb.entity';
import { HosGuahaoYb } from 'src/api/guahao/entities/guahao_yb.entity';
import { apiDecrypt, apiEncryption } from 'src/util/cryptoJs';
import { HosCyjs } from 'src/api/cyjs/entities/cyj.entity'
import { HosCyjsYb } from 'src/api/cyjs/entities/cyjYb.entity';
import { WechatService } from 'src/api/wechat/wechat.service';

@Injectable()
export class OrderService {

  constructor(
    @InjectRepository(HosGuahao, 'zzj') private readonly guahaoRepository: Repository<HosGuahao>,
    @InjectRepository(HosGuahaoYb, 'zzj') private readonly guahaoybRepository: Repository<HosGuahaoYb>,
    @InjectRepository(HosMzjf, 'zzj') private readonly mzjfRepository: Repository<HosMzjf>,
    @InjectRepository(HosMzjfYb, 'zzj') private readonly mzjfybRepository: Repository<HosMzjfYb>,
    @InjectRepository(HosZyyj, 'zzj') private readonly zyyjRepository: Repository<HosZyyj>,
    @InjectRepository(HosCyjsYb, 'zzj') private readonly cyjsybRepository: Repository<HosCyjsYb>,
    @InjectRepository(HosCyjs, 'zzj') private readonly cyjsRepository: Repository<HosCyjs>,
    private readonly redisService: RedisService,
    private readonly wechatService: WechatService
  ) { }



  async findguahao(reqJson) {
    try {
      const querys = {}

      if (reqJson.startTime) {
        querys['create_time'] = Between(reqJson.startTime, reqJson.endTime)
      }
      if (reqJson.patientId) {
        querys["patientId"] = reqJson.patientId
      }
      if (reqJson.patientName) {
        querys["patientName"] = reqJson.patientName
      }
      if (reqJson.outTradeNo) {
        querys["outTradeNo"] = reqJson.outTradeNo
      }
      if (reqJson.status || reqJson.status == 0) {
        querys["status"] = reqJson.status
      }
      const guahao = await this.guahaoRepository.find({ where: querys, order: { id: 'DESC' } })
      return { response: { response: guahao }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async findguahaoyb(reqJson) {
    try {
      const guahaoyb = await this.guahaoybRepository.findOne({ where: { guahaoId: reqJson.guahaoId } })
      return { response: { response: guahaoyb }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findmzjf(reqJson) {
    try {
      const querys = {}

      if (reqJson.startTime) {
        querys['create_time'] = Between(reqJson.startTime, reqJson.endTime)
      }
      if (reqJson.patientId) {
        querys["patientId"] = reqJson.patientId
      }
      if (reqJson.patientName) {
        querys["patientName"] = reqJson.patientName
      }
      if (reqJson.outTradeNo) {
        querys["outTradeNo"] = reqJson.outTradeNo
      }
      if (reqJson.status || reqJson.status == 0) {
        querys["status"] = reqJson.status
      }

      const mzjf = await this.mzjfRepository.find({ where: querys, order: { id: 'DESC' } })
      return { response: { response: mzjf }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findmzjfyb(reqJson) {
    try {
      const mzjfyb = await this.mzjfybRepository.findOne({ where: { mzjfId: reqJson.mzjfId } })
      return { response: { response: mzjfyb }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findzyyj(reqJson) {
    try {
      const querys = {}

      if (reqJson.startTime) {
        querys['create_time'] = Between(reqJson.startTime, reqJson.endTime)
      }
      if (reqJson.patientId) {
        querys["patientId"] = reqJson.patientId
      }
      if (reqJson.patientName) {
        querys["patientName"] = reqJson.patientName
      }
      if (reqJson.outTradeNo) {
        querys["outTradeNo"] = reqJson.outTradeNo
      }
      if (reqJson.status || reqJson.status == 0) {
        querys["status"] = reqJson.status
      }

      const zyyj = await this.zyyjRepository.find({ where: querys, order: { id: 'DESC' } })
      return { response: { response: zyyj }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findcyjs(reqJson) {
    try {
      const querys = {}

      if (reqJson.startTime) {
        querys['create_time'] = Between(reqJson.startTime, reqJson.endTime)
      }
      if (reqJson.patientId) {
        querys["patientId"] = reqJson.patientId
      }
      if (reqJson.patientName) {
        querys["patientName"] = reqJson.patientName
      }
      if (reqJson.outTradeNo) {
        querys["outTradeNo"] = reqJson.outTradeNo
      }
      if (reqJson.status) {
        querys["status"] = reqJson.status
      }
      const cyjs = await this.cyjsRepository.find({ where: querys, order: { id: 'DESC' } })
      return { response: { response: cyjs }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }

  async findcyjsyb(reqJson) {
    try {
      const cyjsby = await this.cyjsybRepository.findOne({ where: { cyjsId: reqJson.cyjsId } })
      return { response: { response: cyjsby }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }


  async queryOrder(reqJosn) {
    try {
      const query = await this.wechatService.query({ outTradeNo: reqJosn.outTradeNo })

      return { response: { response: query.response }, ok: query.ok ? true : false }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async orderTuikuan(reqJson) {
    try {
      let params = {
        outTradeNo: reqJson.outTradeNo,
        refundAmount: reqJson.refundAmount,
        patientId: reqJson.patientId,
        patientName: reqJson.patientName,
        operator:reqJson.operator,
        outRefundNo: reqJson.outRefundNo,
        reason: reqJson.reason,
        totalAmount: reqJson.totalAmount,
      }
      const refund = await this.wechatService.refund(params)
      if (refund.ok) {
        switch (reqJson.type) {
          case 'gh':
            const guahao = await this.guahaoRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
            await this.guahaoRepository.update(guahao.id, { status: 2 });
            break;
          case 'mz':
            const mzjf = await this.mzjfRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
            await this.mzjfRepository.update(mzjf.id, { status: 2 });;
            break;
          case 'zy':
            const zyyj = await this.zyyjRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
            await this.zyyjRepository.update(zyyj.id, { status: 2 });
            break;
        }
      }
      return { response: { response: refund.response.response }, ok: refund.ok ? true : false }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async orderYbTuikuan(reqJson) {
    try {

      if (reqJson.type == 'gh') {
        const guahao = await this.guahaoRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
        if (guahao.type == '2') {
          await this.guahaoRepository.update(guahao.id, { status: 2 });
          return { response: { response: "退款成功" }, ok: true }
        } else if (guahao.type == '3') {
          let params = {
            patientId: reqJson.patientId,
            patientName: reqJson.patientName,
            operator:reqJson.operator,
            outRefundNo: reqJson.outRefundNo,
            outTradeNo: reqJson.outTradeNo,
            reason: reqJson.reason,
            refundAmount: reqJson.refundAmount,
            totalAmount: reqJson.totalAmount,
          }
          const refund = await this.wechatService.refund(params)
          if (refund.ok) {
            await this.guahaoRepository.update(guahao.id, { status: 2 });
            return { response: { response: "退款成功" }, ok: true }
          } else {
            return { response: { response: "医保冲正成功，现金退款失败" }, ok: false }
          }
        } else {
          let params = {
            patientId: reqJson.patientId,
            patientName: reqJson.patientName,
            operator:reqJson.operator,
            outRefundNo: reqJson.outRefundNo,
            outTradeNo: reqJson.outTradeNo,
            reason: reqJson.reason,
            refundAmount: reqJson.refundAmount,
            totalAmount: reqJson.totalAmount,
          }
          const refund = await this.wechatService.refund(params)
          if (refund.ok) {
            await this.guahaoRepository.update(guahao.id, { status: 2 });
            return { response: { response: "退款成功" }, ok: true }
          } else {
            return { response: { response: "退款失败" }, ok: false }
          }
        }
      } else if (reqJson.type == 'mz') {
        const mzjf = await this.mzjfRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
        if (mzjf.type == '2') {
          await this.mzjfRepository.update(mzjf.id, { status: 2 });
          return { response: { response: "退款成功" }, ok: true }
        } else if (mzjf.type == '3') {
          let params = {
            patientId: reqJson.patientId,
            patientName: reqJson.patientName,
            operator:reqJson.operator,
            outRefundNo: reqJson.outRefundNo,
            outTradeNo: reqJson.outTradeNo,
            reason: reqJson.reason,
            refundAmount: reqJson.refundAmount,
            totalAmount: reqJson.totalAmount,
          }
          const refund = await this.wechatService.refund(params)
          if (refund.ok) {
            await this.mzjfRepository.update(mzjf.id, { status: 2 });
            return { response: { response: "退款成功" }, ok: true }
          } else {
            return { response: { response: "医保冲正成功，现金退款失败" }, ok: false }
          }
        } else {
          let params = {
            patientId: reqJson.patientId,
            patientName: reqJson.patientName,
            operator:reqJson.operator,
            outRefundNo: reqJson.outRefundNo,
            outTradeNo: reqJson.outTradeNo,
            reason: reqJson.reason,
            refundAmount: reqJson.refundAmount,
            totalAmount: reqJson.totalAmount,
          }
          const refund = await this.wechatService.refund(params)
          if (refund.ok) {
            await this.mzjfRepository.update(mzjf.id, { status: 2 });
            return { response: { response: "退款成功" }, ok: true }
          } else {
            return { response: { response: "退款失败" }, ok: false }
          }
        }
      } else if (reqJson.type == 'cy') {
        const cyjs = await this.cyjsRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
        if (cyjs.type == '2') {
          await this.cyjsRepository.update(cyjs.id, { status: 2 });
          return { response: { response: "退款成功" }, ok: true }
        } else if (cyjs.type == '3') {
          let params = {
            outTradeNo: reqJson.outTradeNo,
            refundAmount: reqJson.refundAmount,
          }
          const refund = await axiosPost("http://192.168.0.135:9999/cashier/polymerization/refund", {}, params)
          if (refund.code == 0) {
            await this.cyjsRepository.update(cyjs.id, { status: 2 });
            return { response: { response: "退款成功" }, ok: true }
          } else {
            return { response: { response: "医保冲正成功，现金退款失败" }, ok: false }
          }

        }
      } else if (reqJson.type == 'zy') {
        const zyyj = await this.zyyjRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })

        let params = {
          outTradeNo: reqJson.outTradeNo,
          refundAmount: reqJson.refundAmount,
        }
        const refund = await axiosPost("http://192.168.0.135:9999/cashier/polymerization/refund", {}, params)
        if (refund.code == 0) {
          await this.zyyjRepository.update(zyyj.id, { status: 2 });
          return { response: { response: "退款成功" }, ok: true }
        } else {
          return { response: { response: "退款失败" }, ok: false }
        }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

}
