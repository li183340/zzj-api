import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Hosdes } from './entities/hosdes.entity';
import { Repository } from 'typeorm';
import * as moment from 'moment'

@Injectable()
export class HosdesService {
  constructor(@InjectRepository(Hosdes, 'zzj') private readonly hosdesRepository: Repository<Hosdes>) { }


  async create(reqJson) {
    try {
      const hosdes = new Hosdes()
      hosdes.introduction = reqJson.introduction
      await this.hosdesRepository.save(hosdes)
      return { response: { response: "操作成功" }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

 async find() {
    try{
      const hosdes = await this.hosdesRepository.find({order:{id:'DESC'}})
      return { response: { response: hosdes[0] }, ok: true };
    }catch(err){
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
