import { Injectable } from '@nestjs/common';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './entities/doctor.entity';
import * as moment from 'moment'
import { HisService } from 'src/api/his/his.service';
import { Cron } from '@nestjs/schedule';


@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor, 'zzj') private readonly doctorRepository: Repository<Doctor>,
    private readonly hisService: HisService
  ) { }


  async create(createDoctorDto: CreateDoctorDto) {
    try {
      const doctor = new Doctor()
      doctor.deptCode = createDoctorDto.deptCode
      doctor.deptName = createDoctorDto.deptName
      doctor.description = createDoctorDto.description
      doctor.doctorCode = createDoctorDto.doctorCode
      doctor.doctorName = createDoctorDto.doctorName
      doctor.goodAt = createDoctorDto.goodAt
      doctor.photoUrl = createDoctorDto.photoUrl
      doctor.title = createDoctorDto.title
      doctor.sort = createDoctorDto.sort
      await this.doctorRepository.save(doctor)
      return {response:{response:"操作成功"},ok:true}
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findAll(reqJson) {
    try {
      const doctor = await this.doctorRepository.find({ where: reqJson })
      return { response: { response: doctor }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(reqJson) {
    try {
      const doctor = await this.doctorRepository.findOne({ where: reqJson })
      return { response: { response: doctor }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      await this.doctorRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(reqJson) {
    try {
      await this.doctorRepository.delete(reqJson.id)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
