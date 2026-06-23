import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { ImgAndText } from './entities/imgandtext.entity';
import { ImgandtextController } from './imgandtext.controller';
import { ImgandtextService } from './imgandtext.service';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([ImgAndText], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [ImgandtextController],
  providers: [ImgandtextService]
})
export class ImgandtextModule {}