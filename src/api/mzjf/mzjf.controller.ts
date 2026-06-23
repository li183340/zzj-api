import { Body, Controller, HttpCode, Post, UseInterceptors } from '@nestjs/common';
import { MzjfService } from './mzjf.service';
import { apiInterceptor } from 'src/util/api.interceptor';
import { apiReqJson } from 'src/util/api.decrypto';
import { ApiPipe } from 'src/util/api.pipe';

@Controller('mzjf')
@UseInterceptors(apiInterceptor)
export class MzjfController {
  constructor(private readonly mzjfService: MzjfService) { }

  @Post('create')
  @HttpCode(200)
  async create(@apiReqJson() reqJson) {
    return await this.mzjfService.create(reqJson)
  }

  @Post('payquery')
  @HttpCode(200)
  async payquery(@apiReqJson() reqJson) {
    return await this.mzjfService.payquery(reqJson)
  }

  @Post('paybank')
  @HttpCode(200)
  async paybank(@apiReqJson() reqJson) {
    return await this.mzjfService.paybank(reqJson)
  }

  @Post('createMzjfYb')
  @HttpCode(200)
  async createMzjfYb(@apiReqJson() reqJson) {
    return await this.mzjfService.createMzjfYb(reqJson)
  }

  @Post('createYb')
  @HttpCode(200)
  async createYb(@apiReqJson() reqJson) {
    return await this.mzjfService.createYb(reqJson)
  }

}
