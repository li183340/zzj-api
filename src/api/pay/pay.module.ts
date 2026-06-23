import { Module } from '@nestjs/common';
import { PayService } from './pay.service';
import { PayController } from './pay.controller';
import { HosGuahao } from '../guahao/entities/guahao.entity';
import { HosGuahaoYb } from '../guahao/entities/guahao_yb.entity'
import { HosMzjf } from '../mzjf/entities/mzjf.entity';
import { HosZyyj } from '../zyyj/entities/zyyj.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WechatModule } from '../wechat/wechat.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
@Module({
  imports:[TypeOrmModule.forFeature([HosGuahao,HosGuahaoYb,HosMzjf,HosZyyj], 'zzj'),WechatModule,MyRedisModule],
  controllers: [PayController],
  providers: [PayService],
  exports:[PayService]
})
export class PayModule {}
