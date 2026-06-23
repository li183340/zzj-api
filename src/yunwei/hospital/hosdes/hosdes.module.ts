import { Module } from '@nestjs/common';
import { HosdesService } from './hosdes.service';
import { HosdesController } from './hosdes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import {Hosdes} from './entities/hosdes.entity'
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([Hosdes], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [HosdesController],
  providers: [HosdesService],
})
export class HosdesModule {}
