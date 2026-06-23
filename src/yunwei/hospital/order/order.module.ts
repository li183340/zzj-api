import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { HosZyyj } from 'src/api/zyyj/entities/zyyj.entity';
import { HosGuahao } from 'src/api/guahao/entities/guahao.entity';
import { HosMzjf } from 'src/api/mzjf/entities/mzjf.entity';
import { MyRedisModule } from '../../redis/redis.module';
import { HosMzjfYb } from 'src/api/mzjf/entities/mzjf_yb.entity';
import { HosGuahaoYb } from 'src/api/guahao/entities/guahao_yb.entity';
import {HosCyjs} from 'src/api/cyjs/entities/cyj.entity'
import { HosCyjsYb } from 'src/api/cyjs/entities/cyjYb.entity';
import { WechatModule } from 'src/api/wechat/wechat.module';
@Module({
  imports:[TypeOrmModule.forFeature([HosZyyj,HosGuahao,HosMzjf,HosMzjfYb,HosGuahaoYb,HosCyjs,HosCyjsYb], 'zzj'),JwtauthModule,MyRedisModule,WechatModule],
  controllers: [OrderController],
  providers: [OrderService]
})
export class OrderModule {}