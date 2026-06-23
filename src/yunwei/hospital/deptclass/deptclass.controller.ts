import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiPipe } from 'src/util/yunwei.pipe';

import {
  Controller,
  HttpCode,
  Post,
  SetMetadata,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { DeptclassService } from './deptclass.service';
import { CreateDeptclassDto } from './dto/create-deptclass.dto';

@Controller('deptclass')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class DeptclassController {
  constructor(private readonly deptclassService: DeptclassService) { }

  @Post("create")
  @HttpCode(200)
  @SetMetadata('level', 2)
  async create(@YunweiReqJson(YunweiPipe) createDeptclassDto: CreateDeptclassDto) {
    return await this.deptclassService.create(createDeptclassDto);
  }

  @Post('findAll')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAll(@YunweiReqJson() reqJson) {
    return await this.deptclassService.findAll(reqJson);
  }

  @Post('findOne')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findOne(@YunweiReqJson() reqJson) {
    return await this.deptclassService.findOne(reqJson);
  }

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async update(@YunweiReqJson() reqJson) {
    return await this.deptclassService.update(reqJson);
  }

  @Post('delClass')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async del(@YunweiReqJson() reqJson){
    return await this.deptclassService.delClass(reqJson)
  }


  @Post('getHisDept')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async getHisDept(@YunweiReqJson() reqJson) {
    return await this.deptclassService.getHisDept(reqJson)
  }

  @Post('findAllDept')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAllDept(@YunweiReqJson() reqJson) {
    return await this.deptclassService.findAllDept(reqJson)
  }

  @Post('findclassAndDept')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findclassAndDept(@YunweiReqJson() reqJson) {
    return await this.deptclassService.findclassAndDept(reqJson)
  }

  @Post('updateDept')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async updateDept(@YunweiReqJson() reqJson) {
    return await this.deptclassService.updateDept(reqJson)
  }

  @Post('delDept')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async delDept(@YunweiReqJson() reqJson){
    return await this.deptclassService.delDept(reqJson)
  }
}
