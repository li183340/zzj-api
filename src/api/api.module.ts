import * as dotenv from 'dotenv';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { VersionModule } from './version/version.module';
import { TerminalModule } from './terminal/terminal.module';
import { SocketsModule } from 'src/sockets/sockets.module';
import { PdfModule } from './pdf/pdf.module';
import { InvoiceModule } from './invoice/invoice.module';
import { GuahaoModule } from './guahao/guahao.module';
import { MzjfModule } from './mzjf/mzjf.module';
import { ZyyjModule } from './zyyj/zyyj.module';
import { CyjsModule } from './cyjs/cyjs.module';
import { HospitalModule } from './hospital/hospital.module';
import { PayModule } from './pay/pay.module';
import { WechatModule } from './wechat/wechat.module';

dotenv.config({path:'.sql'})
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
  VersionModule, 
  TerminalModule,
  SocketsModule,
  PdfModule,
 InvoiceModule,
  GuahaoModule,
  MzjfModule,
  ZyyjModule,
  CyjsModule,
  HospitalModule,
  PayModule,
  WechatModule
  ],
})
export class ApiModule {}
