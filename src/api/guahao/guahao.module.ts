import { Module,forwardRef } from '@nestjs/common';
import { GuahaoService } from './guahao.service';
import { GuahaoController } from './guahao.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HosGuahao } from './entities/guahao.entity';
import { HisModule } from '../his/his.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import {HosGuahaoYb} from './entities/guahao_yb.entity'
import { WechatModule } from '../wechat/wechat.module';

@Module({
  imports:[TypeOrmModule.forFeature([HosGuahao,HosGuahaoYb], 'zzj'),MyRedisModule,WechatModule,HisModule],
  controllers: [GuahaoController],
  providers: [GuahaoService],
  exports:[GuahaoService]
})
export class GuahaoModule {}
