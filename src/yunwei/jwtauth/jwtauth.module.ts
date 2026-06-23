import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { JwtauthService } from './jwtauth.service';
import { MyRedisModule } from '../redis/redis.module';
import * as dotenv from 'dotenv'
dotenv.config({path:'.key'})

@Module({
  imports:[
    JwtModule.register({
    secret: "b2a24a61c2c771de",
  }),MyRedisModule],
  providers: [JwtauthService],
  exports:[JwtauthService,JwtModule]
})
export class JwtauthModule {}
