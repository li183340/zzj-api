import { Controller, Post, HttpCode, UseInterceptors, UseGuards, SetMetadata } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from '../jwtauth/guard/guard.guard';

@Controller('statistics')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) { }


  @Post('day')
  @HttpCode(200)
  @SetMetadata('level', 3)

  async dayCount(@YunweiReqJson() reqJson) {
    return await this.statisticsService.dayCount()
  }


  @Post('month')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async monthCount(@YunweiReqJson() reqJson) {
    return await this.statisticsService.monthCount()
  }

  @Post('monthStatis')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async monthStatis(@YunweiReqJson() reqJson) {
    return await this.statisticsService.monthStatis()
  }

  @Post('monthPrintStatis')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async monthPrintStatis(@YunweiReqJson() reqJson) {
    return await this.statisticsService.monthPrintStatis()
  }


  @Post('terminalCount')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async terminalCount(@YunweiReqJson() reqJson) {
    return await this.statisticsService.terminalCount(reqJson)
  }

}
