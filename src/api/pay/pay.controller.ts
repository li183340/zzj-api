import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode } from '@nestjs/common';
import { PayService } from './pay.service';
import { CreatePayDto } from './dto/create-pay.dto';
import { UpdatePayDto } from './dto/update-pay.dto';
import { apiReqJson } from 'src/util/api.decrypto';

@Controller('pay')
export class PayController {
  constructor(private readonly payService: PayService) {}

  @Post('close')
  @HttpCode(200)
  create(@apiReqJson() reqJson) {
    return this.payService.close(reqJson);
  }
}
