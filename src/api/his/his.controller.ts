import { Controller, Post, UseInterceptors, HttpCode } from '@nestjs/common';
import { HisService } from './his.service';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';

@Controller('his')
@UseInterceptors(apiInterceptor)
export class HisController {
  constructor(private readonly hisService: HisService) { }
  @Post('getHis')
  @HttpCode(200)
  async create(@apiReqJson() reqJson) {
    return await this.hisService.getHis(reqJson);
  }

  
}
