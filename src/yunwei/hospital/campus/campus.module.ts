import { Module } from '@nestjs/common';
import { CampusService } from './campus.service';
import { CampusController } from './campus.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Campus } from './entities/campus.entity';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
import { HisModule } from 'src/api/his/his.module';
import { ScheduleModule } from '@nestjs/schedule';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([Campus], 'zzj'),JwtauthModule,HisModule,ScheduleModule.forRoot(),MyRedisModule],
  controllers: [CampusController],
  providers: [CampusService],
})
export class CampusModule {}
