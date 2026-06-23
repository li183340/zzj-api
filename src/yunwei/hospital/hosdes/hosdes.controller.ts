import { Controller, HttpCode, Post, UseGuards,UseInterceptors,SetMetadata } from '@nestjs/common';
import { HosdesService } from './hosdes.service';
import { GuardGuard } from 'src/yunwei/jwtauth/guard/guard.guard';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';

@Controller('hosdes')
@UseGuards(GuardGuard)
@UseInterceptors(YunweiInterceptor)
export class HosdesController {
  constructor(private readonly hosdesService: HosdesService) {}

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level',2)
 async create(@YunweiReqJson() reqJson) {
    return await this.hosdesService.create(reqJson);
  }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level',3)
  async find() {
    return await this.hosdesService.find();
  }


}
