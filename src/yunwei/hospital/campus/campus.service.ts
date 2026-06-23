import { Injectable } from '@nestjs/common';
import { CreateCampusDto } from './dto/create-campus.dto';
import { UpdateCampusDto } from './dto/update-campus.dto';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Campus } from './entities/campus.entity';
import { Repository } from 'typeorm';
import { HisService } from 'src/api/his/his.service';

@Injectable()
export class CampusService {
  
  constructor(
      @InjectRepository(Campus, 'zzj') private readonly campusRepository: Repository<Campus>,
      private readonly hisService: HisService
  
    ) { }

  
    async create(reqJson) {
      try {
          const campu = new Campus()
          campu.hosp_address = reqJson.hosp_address
          campu.hosp_id = reqJson.hosp_id
          campu.hosp_name = reqJson.hosp_name
          campu.hosp_tel = reqJson.hosp_tel
          campu.img = reqJson.img
          campu.status = true
          await this.campusRepository.save(campu)
          return { response: { response: "操作成功" }, ok: true }
       
        //请求his
      } catch (err) {
        return { response: { response: err.toString() }, ok: false }
      }
    }

    async find(reqJson){
      try{
        const campus = await this.campusRepository.find()
        return {response:{response:campus},ok:true}
      }catch(err){
        return { response: { response: err.toString() }, ok: false }
      }
    }
  
    async update(reqJson) {
      try {
        await this.campusRepository.save(reqJson)
        return { response: { response: "操作成功" }, ok: true }
      } catch (err) {
        return { response: { response: err.toString() }, ok: false }
      }
    }

    async remove(reqJson){
      try{
        await this.campusRepository.delete(reqJson.id)
        return { response: { response: "操作成功" }, ok: true }
      }catch(err){
        return { response: { response: err.toString() }, ok: false }
      }
    }
}
