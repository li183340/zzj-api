import { Injectable } from '@nestjs/common';
import { CreateCyjDto } from './dto/create-cyj.dto';
import { UpdateCyjDto } from './dto/update-cyj.dto';
import {HosCyjsYb} from "./entities/cyjYb.entity"
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CyjsService {
  constructor(
    @InjectRepository(HosCyjsYb,'zzj') private readonly cyjsybRepository:Repository<HosCyjsYb>
  ){}

  async createYb(reqJson) {
      try {
        const cyjs = await this.cyjsybRepository.findOne({ where: { cyjsId: reqJson.cyjsId } }) || new HosCyjsYb()
        cyjs.patinfo = JSON.stringify(reqJson.patinfo)
        cyjs.cyjsId = reqJson.cyjsId
        switch (reqJson.type) {
          case '1101':
            cyjs.request1101 = JSON.stringify(reqJson.request1101)
            cyjs.response1101 = JSON.stringify(reqJson.response1101)
            ;break
          case '2402':
            cyjs.request2402 = JSON.stringify(reqJson.request2402)
            cyjs.response2402 = JSON.stringify(reqJson.response2402)
              ; break
          case '2301':
            cyjs.request2301 = JSON.stringify(reqJson.request2301)
            cyjs.response2301 = JSON.stringify(reqJson.response2301)
              ; break
          case '2303A':
            cyjs.request2303A = JSON.stringify(reqJson.request2303A)
            cyjs.response2303A = JSON.stringify(reqJson.response2303A)
              ; break
          case '2304A':
            cyjs.request2304A = JSON.stringify(reqJson.request2304A)
            cyjs.response2304A = JSON.stringify(reqJson.response2304A)
              ; break
          
        }
        await this.cyjsybRepository.save(cyjs)
  
        return { response: { response: '操作成功' }, ok: true }
      } catch (err) {
        return { response: { response: err.toString() }, ok: false }
      }
    }
}
