import { Module } from '@nestjs/common';
import { DeviceService } from './device.service';
import { DeviceController } from './device.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Device } from './entities/device.entity';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([Device], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [DeviceController],
  providers: [DeviceService],
})
export class DeviceModule {}
