import { Module,forwardRef } from '@nestjs/common';
import { MzjfService } from './mzjf.service';
import { MzjfController } from './mzjf.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HosMzjf } from './entities/mzjf.entity';
import { HisModule } from '../his/his.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { HosMzjfYb } from './entities/mzjf_yb.entity';
import {WechatModule} from '../wechat/wechat.module';
@Module({
  imports:[TypeOrmModule.forFeature([HosMzjf,HosMzjfYb], 'zzj'),HisModule,MyRedisModule,WechatModule],
  controllers: [MzjfController],
  providers: [MzjfService],
  exports:[MzjfService]
})
export class MzjfModule {}
