import {
  Controller,
  HttpCode,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';
import { HospitalService } from './hospital.service';

@Controller('hospital')
@UseInterceptors(apiInterceptor)
export class HospitalController {
  constructor(private readonly hospitalService: HospitalService) {}


  @Post('findTerminalConfig')
  @HttpCode(200)
  async findTerminalConfig(@apiReqJson() reqJson) {
    return await this.hospitalService.findTerminalConfig(reqJson);
  }

  @Post('findCity')
  @HttpCode(200)
  async findCity(@apiReqJson() reqJson) {
    return await this.hospitalService.findCity(reqJson);
  }

  @Post('findHosdes')
  @HttpCode(200)
  async findHosdes(@apiReqJson() reqJson) {
    return await this.hospitalService.findHosdes(reqJson);
  }

  @Post('findImageText')
  @HttpCode(200)
  async findImgAndText(@apiReqJson() reqJson) {
    return await this.hospitalService.findImgAndText(reqJson);
  }

  @Post('findMessage')
  @HttpCode(200)
  async findMessage(@apiReqJson() reqJson) {
    return await this.hospitalService.findMessage(reqJson);
  }

  @Post('findDoctor')
  @HttpCode(200)
  async findDoctor(@apiReqJson() reqJson) {
    return await this.hospitalService.findDoctor(reqJson);
  }

  @Post('findTerminalBanner')
  @HttpCode(200)
  async findTerminalBanner(@apiReqJson() reqJson) {
    return await this.hospitalService.findTerminalBanner(reqJson);
  }

  @Post('findTerminalPageMenu')
  @HttpCode(200)
  async findTerminalPageMenu(@apiReqJson() reqJson) {
    return await this.hospitalService.findTerminalPageMenu(reqJson);
  }

  @Post('findCampus')
  @HttpCode(200)
  async findCampus(@apiReqJson() reqJson) {
    return await this.hospitalService.findCampus();
  }

  @Post('findDeptClass')
  @HttpCode(200)
  async findDeptClass(@apiReqJson() reqJson) {
    return await this.hospitalService.findDeptClass(reqJson);
  }

  @Post('findDept')
  @HttpCode(200)
  async findDept(
    @apiReqJson()
    reqJson,
  ) {
    return await this.hospitalService.findDept(reqJson);
  }

  @Post('findGuidanceBodyParts')
  @HttpCode(200)
  async findGuidanceBodyParts(@apiReqJson() reqJson) {
    return await this.hospitalService.findGuidanceBodyParts(reqJson);
  }

  @Post('findDeptsByBodyPart')
  @HttpCode(200)
  async findDeptsByBodyPart(
    @apiReqJson() reqJson,
  ) {
    return await this.hospitalService.findDeptsByBodyPart(reqJson);
  }

  @Post('statisticClickCreate')
  @HttpCode(200)
  async statisticClickCreate(@apiReqJson() reqJson) {
    return await this.hospitalService.statisticClickCreate(reqJson);
  }

  @Post('printStatisticCreate')
  @HttpCode(200)
  async printStatisticCreate(@apiReqJson() reqJson) {
    return await this.hospitalService.printStatisticCreate(reqJson);
  }
  
  @Post('printStatisticFind')
  @HttpCode(200)
  async printStatisticFind(@apiReqJson() reqJson) {
    return await this.hospitalService.printStatisticFind(reqJson);
  }
}
