import { Module } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { DoctorsController } from './doctors.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from './entities/doctor.entity';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { HisModule } from 'src/api/his/his.module';
import { ScheduleModule } from '@nestjs/schedule';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports: [TypeOrmModule.forFeature([Doctor], 'zzj'), JwtauthModule, HisModule, ScheduleModule.forRoot(),MyRedisModule],
  controllers: [DoctorsController],
  providers: [DoctorsService]
})
export class DoctorsModule { }
