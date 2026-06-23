import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, HttpCode, SetMetadata, Query, UseInterceptors } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';


@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
@Controller('doctor')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) { }

  @Post('create')
  @SetMetadata('level', 3)
  @HttpCode(200)
  async create(@YunweiReqJson() reqJson:CreateDoctorDto) {
    return this.doctorsService.create(reqJson);
  }

  @Post('findAll')
  @SetMetadata('level', 3)
  @HttpCode(200)
  async findAll(@YunweiReqJson() reqJson) {
    return this.doctorsService.findAll(reqJson);
  }


  @Post('update')
  @SetMetadata('level', 2)
  @HttpCode(200)
  async update(@YunweiReqJson() reqJson) {
    return this.doctorsService.update(reqJson);
  }

  @Post('del')
  @SetMetadata('level', 2)
  @HttpCode(200)
  async remove(@YunweiReqJson() reqJson) {
    return this.doctorsService.remove(reqJson);
  }
}
