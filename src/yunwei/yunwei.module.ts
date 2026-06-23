import * as dotenv from 'dotenv';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MyRedisModule } from './redis/redis.module';
import { UploadModule } from './upload/upload.module';
import { HospitalModule } from './hospital/hospital.module';
import { StatisticsModule } from './statistics/statistics.module';
import { SettingModule } from './setting/setting.module';
import { ZzjModule } from './zzj/zzj.module';
dotenv.config({ path: '.sql' })
@Module({
  imports: [TypeOrmModule.forRoot({
    name:'zzj',
    type: 'mysql',
    username: "root",
    password: "A-EOm7b@6F!D1hlo",
    host: "localhost",
    port:3306,
    database: "zzj",
    // 生产环境务必 false，用 migrations 管理表结构，避免误删数据
    synchronize: true,
    retryDelay: 500,
    retryAttempts: 10,
    autoLoadEntities: true,
    timezone: 'local',
    dateStrings: true,
    // 开发环境可开启 SQL 日志：logging: true 或 ['error', 'warn']
    ...(process.env.NODE_ENV !== 'production' && { logging: ['error', 'warn'] }),
  }),
    SettingModule,
    UploadModule,
    MyRedisModule,
    HospitalModule,
    StatisticsModule,
    ZzjModule
  ]
})
export class YunweiModule { }