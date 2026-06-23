import { Controller,  Post, UseInterceptors, HttpCode, Body } from '@nestjs/common';
import { ZyyjService } from './zyyj.service';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';
import { ApiPipe } from 'src/util/api.pipe';

@Controller('zyyj')
@UseInterceptors(apiInterceptor)
export class ZyyjController {
  constructor(private readonly zyyjService: ZyyjService) {}

  @Post('create')
  @HttpCode(200)
  async create(@apiReqJson() reqJson) {
    return await this.zyyjService.create(reqJson)
  }

  @Post('payquery')
  @HttpCode(200)
  async payquery(@apiReqJson() reqJson) {
    return await this.zyyjService.payquery(reqJson)
  }

  @Post('paybank')
  @HttpCode(200)
  async paybank(@apiReqJson() reqJson) {
    return await this.zyyjService.paybank(reqJson)
  }


}
