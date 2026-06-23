import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, HttpCode } from '@nestjs/common';
import { WechatService } from './wechat.service';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';
import { RefundDto } from './dto/refund.dto';
import { ApiPipe } from 'src/util/api.pipe';

@Controller('wechat')
export class WechatController {
  constructor(private readonly wechatService: WechatService) { }

  @Post('refund')
  @HttpCode(200)
  @UseInterceptors(apiInterceptor)
  async refund(@apiReqJson(ApiPipe) reqJson: RefundDto) {
    return await this.wechatService.refund(reqJson)
  }

  @Post('refundQuery')
  @HttpCode(200)
  @UseInterceptors(apiInterceptor)
  async refundQuery(@apiReqJson() reqJson) {
    return await this.wechatService.queryRefund(reqJson)
  }

  @Post('closepay')
  @HttpCode(200)
  @UseInterceptors(apiInterceptor)
  async closepay(@apiReqJson() reqJson){
    return await this.wechatService.closepay(reqJson)
  }

  @Post('query')
  @HttpCode(200)
  @UseInterceptors(apiInterceptor)
  async query(@apiReqJson() reqJson){
    return await this.wechatService.query(reqJson)
  }
}
