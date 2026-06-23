import { Module } from '@nestjs/common';
import { HisService } from './his.service';
import { HisController } from './his.controller';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[MyRedisModule],
  controllers: [HisController],
  providers: [HisService],
  exports:[HisService]
})
export class HisModule {}
