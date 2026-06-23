import { Module } from '@nestjs/common';
import { CyjsService } from './cyjs.service';
import { CyjsController } from './cyjs.controller';
import { HosCyjs } from './entities/cyj.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import {HosCyjsYb} from "./entities/cyjYb.entity"
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
@Module({
  imports:[TypeOrmModule.forFeature([HosCyjs,HosCyjsYb], 'zzj'),MyRedisModule],
  controllers: [CyjsController],
  providers: [CyjsService],
})
export class CyjsModule {}
