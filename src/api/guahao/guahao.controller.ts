import { Controller, HttpCode, Post, UseInterceptors } from '@nestjs/common';
import { GuahaoService } from './guahao.service';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';
import { ApiPipe } from 'src/util/api.pipe';

@Controller('guahao')
@UseInterceptors(apiInterceptor)
export class GuahaoController {
  constructor(private readonly guahaoService: GuahaoService) { }


  @Post('create')
  @HttpCode(200)
  async create(@apiReqJson() reqJson) {
    return await this.guahaoService.create(reqJson)
  }

  @Post('payquery')
  @HttpCode(200)
  async payquery(@apiReqJson() reqJson) {
    return await this.guahaoService.payquery(reqJson)
  }

  @Post('paybank')
  @HttpCode(200)
  async paybank(@apiReqJson() reqJson) {
    return await this.guahaoService.paybank(reqJson)
  }

  @Post('createGhYb')
  @HttpCode(200)
  async createGhYb(@apiReqJson() reqJson) {
    return await this.guahaoService.createGhYb(reqJson)
  }

  @Post('createYb')
  @HttpCode(200)
  async createYb(@apiReqJson() reqJson) {
    return await this.guahaoService.createYb(reqJson)
  }


  
}
