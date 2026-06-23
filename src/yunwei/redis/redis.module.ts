import { RedisModule } from '@nestjs-modules/ioredis';
import { Module } from '@nestjs/common';

import { RedisService } from './redis.service';
import * as dotenv from 'dotenv'

dotenv.config({path:'.redis'})
@Module({
  imports: [ RedisModule.forRoot({
  
    options: {
      host: "localhost", // Redis 服务器地址
      port: 6379,       // Redis 端口
      db: 2, 
      password:"xingwen@redis"  
    },
    type: 'single',
    
  }),
  ],
  providers: [RedisService],
  exports: [RedisService]
})
export class MyRedisModule { }
