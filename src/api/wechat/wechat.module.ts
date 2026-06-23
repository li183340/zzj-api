import { Module,forwardRef } from '@nestjs/common';
import { WechatService } from './wechat.service';
import { WechatController } from './wechat.controller';
import { WeChatPayModule } from 'nest-wechatpay-node-v3';
import { readFileSync } from 'fs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wechat_notify } from './entities/wechat_notify.entity';
import { Wechat_refund_record } from './entities/wechat_refund_record.entity';
import { Wechat_Bill } from './entities/wechat_bill.entity';
import * as dotenv from 'dotenv'
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { ScheduleModule } from '@nestjs/schedule';

dotenv.config({path:".wechat"})
@Module({
  imports: [
    WeChatPayModule.registerAsync({
      useFactory: async () => {
        return {
          appid: process.env.WECHAT_SP_APPID,//
          mchid: process.env.WECHAT_SP_MCHID,//商户号
          publicKey: readFileSync(process.env.WECHAT_APICLIENT_CERT),
          privateKey: readFileSync(process.env.WECHAT_APICLIENT_KEY),
          serial_no: process.env.WECHAT_SERIAL_NO,//商户证书号
          key: process.env.WECHAT_KEY //v3密钥
        }
      }
    }),
    TypeOrmModule.forFeature([Wechat_refund_record],"zzj"),
    ScheduleModule.forRoot(),
    MyRedisModule,
  ],
  controllers: [WechatController],
  providers: [WechatService],
  exports: [WechatService]
})
export class WechatModule { }