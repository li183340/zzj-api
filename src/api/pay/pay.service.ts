import { Injectable } from '@nestjs/common';
import { CreatePayDto } from './dto/create-pay.dto';
import { UpdatePayDto } from './dto/update-pay.dto';
import { axiosPost } from 'src/util/request';
import { InjectRepository } from '@nestjs/typeorm';
import { HosGuahao } from '../guahao/entities/guahao.entity';
import { HosGuahaoYb } from '../guahao/entities/guahao_yb.entity';
import { HosMzjf } from '../mzjf/entities/mzjf.entity';
import { HosZyyj } from '../zyyj/entities/zyyj.entity';
import { Repository } from 'typeorm';
import { WechatService } from '../wechat/wechat.service';
@Injectable()
export class PayService {
  constructor(
    @InjectRepository(HosGuahao, 'zzj') private readonly hosguahaorepository: Repository<HosGuahao>,
    @InjectRepository(HosMzjf, 'zzj') private readonly hosmzjfRepository: Repository<HosMzjf>,
    @InjectRepository(HosZyyj, 'zzj') private readonly hoszyyjRepository: Repository<HosZyyj>,
    private readonly wechatService: WechatService
  ) { }
  // async native(reqJson) {
  //   try {
  //     const info = await axiosPost('http://172.16.7.38:9999/xingwen/wechat/native', {}, reqJson)
  //     if (info.code == 0) {
  //       return { response: info.response, ok: true }
  //     } else {
  //       return { response: info.response, ok: false }
  //     }
  //   } catch (err) {
  //     return { response: err.toString(), ok: false }
  //   }
  // }

  // async query(reqJson) {
  //   try {
  //     const info = await axiosPost('http://172.16.7.38:9999/xingwen/wechat/query', {}, reqJson)
  //     if (info.code == 0) {
  //       return { response: info.response, ok: true }
  //     } else {
  //       return { response: info.response, ok: false }
  //     }
  //   } catch (err) {
  //     return { response: err.toString(), ok: false }
  //   }
  // }

  async close(reqJson) {
    try {
      const info = await this.wechatService.closepay({ outTradeNo: reqJson.outTradeNo })
      if (info.ok) {
        if (reqJson.type == 'gh') {
          const guahao = await this.hosguahaorepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          guahao.status = 3
          await this.hosguahaorepository.save(guahao)
        } else if (reqJson.type == 'mz') {
          const mzjf = await this.hosmzjfRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          mzjf.status = 3
          await this.hosmzjfRepository.save(mzjf)
        } else if (reqJson.type == 'zyyj') {
          const zyyj = await this.hoszyyjRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          zyyj.status = 3
          await this.hoszyyjRepository.save(zyyj)
        }
        return { response: info.response, ok: true }
      } else {
        if (reqJson.type == 'gh') {
          const guahao = await this.hosguahaorepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          if (guahao.type == '2' || guahao.type == '4') {
            guahao.status = 3
            await this.hosguahaorepository.save(guahao)
          }
        } else if (reqJson.type == 'mz') {
          const mzjf = await this.hosmzjfRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          if (mzjf.type == '2' || mzjf.type == '4') {
            mzjf.status = 3
            await this.hosmzjfRepository.save(mzjf)
          }
        }else if (reqJson.type == 'zyyj') {
          const zyyj = await this.hoszyyjRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          if ( zyyj.type == '4') {
            zyyj.status = 3
            await this.hoszyyjRepository.save(zyyj)
          }
        }
        return { response: info.response, ok: false }
      }
    } catch (err) {
      return { response: err.toString(), ok: false }
    }
  }

  async refund(reqJson) {
    try {
      let params = {

      }
        const info = await axiosPost('http://172.16.7.38:9999/xingwen/wechat/refund', {}, params)
      if (info.code == 0) {
        if (reqJson.type == 'gh') {
          const guahao = await this.hosguahaorepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          guahao.status = 2
          await this.hosguahaorepository.save(guahao)
        } else if (reqJson.type == 'mz') {
          const mzjf = await this.hosmzjfRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          mzjf.status = 2
          await this.hosmzjfRepository.save(mzjf)
        } else if (reqJson.type == 'zy') {
          const zyyj = await this.hoszyyjRepository.findOne({ where: { outTradeNo: reqJson.outTradeNo } })
          zyyj.status = 2
          await this.hoszyyjRepository.save(zyyj)
        }
        return { response: info.response, ok: true }
      } else {
        return { response: info.response, ok: false }
      }
    } catch (err) {
      return { response: err.toString(), ok: false }
    }
  }
}
