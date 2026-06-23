import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UseGuards, HttpCode, SetMetadata } from '@nestjs/common';
import { CampusService } from './campus.service';
import { CreateCampusDto } from './dto/create-campus.dto';
import { UpdateCampusDto } from './dto/update-campus.dto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from 'src/yunwei/jwtauth/guard/guard.guard';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';

@Controller('campus')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class CampusController {
  constructor(private readonly campusService: CampusService) { }

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async create(@YunweiReqJson() reqJson) {
    return await this.campusService.create(reqJson);
  }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level',3)
  async find(@YunweiReqJson() reqJson){
    return await this.campusService.find(reqJson)
  }

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 1)

  async update(@YunweiReqJson() reqJson) {
    return await this.campusService.update(reqJson);
  }


  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async remove(@YunweiReqJson() reqJson) {
    return await this.campusService.remove(reqJson);
  }
}
