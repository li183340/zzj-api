import { Module,forwardRef } from '@nestjs/common';
import { ZyyjService } from './zyyj.service';
import { ZyyjController } from './zyyj.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HosZyyj } from './entities/zyyj.entity';
import { HisModule } from '../his/his.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { WechatModule } from '../wechat/wechat.module';
@Module({
  imports:[TypeOrmModule.forFeature([HosZyyj], 'zzj'),HisModule,MyRedisModule,WechatModule],
  controllers: [ZyyjController],
  providers: [ZyyjService],
  exports:[ZyyjService]
})
export class ZyyjModule {}
