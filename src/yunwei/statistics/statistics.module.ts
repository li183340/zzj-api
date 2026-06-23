import { Module } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MyRedisModule } from '../redis/redis.module';
import { JwtauthModule } from '../jwtauth/jwtauth.module';
import { HosGuahao } from 'src/api/guahao/entities/guahao.entity';
import { HosMzjf } from 'src/api/mzjf/entities/mzjf.entity';
import { HosZyyj } from 'src/api/zyyj/entities/zyyj.entity';
import { Statistic } from './entities/statistic.entity';
import { PrintStatistic } from './entities/print-statistic.entity';
import { Terminal } from 'src/api/terminal/entities/terminal.entity';
@Module({
  imports:[TypeOrmModule.forFeature([HosGuahao,HosMzjf,HosZyyj,Statistic,PrintStatistic,Terminal], 'zzj'),MyRedisModule,JwtauthModule],
  controllers: [StatisticsController],
  providers: [StatisticsService],
})
export class StatisticsModule {}
