import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { DeptclassController } from './deptclass.controller';
import { DeptclassService } from './deptclass.service';
import { Dept } from './entities/dept.entity';
import { Deptclass } from './entities/deptclass.entity';
import { HisModule } from 'src/api/his/his.module';
import { ScheduleModule } from '@nestjs/schedule';
import { Campus } from '../campus/entities/campus.entity';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([Dept,Deptclass,Campus], 'zzj'),JwtauthModule,HisModule,ScheduleModule.forRoot(),MyRedisModule],
  controllers: [DeptclassController],
  providers: [DeptclassService]
})
export class DeptclassModule {}