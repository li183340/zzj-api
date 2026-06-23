import { Module } from '@nestjs/common';
import { VersionService } from './version.service';
import { VersionController } from './version.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Version } from 'src/yunwei/zzj/version/entities/version.entity';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([Version], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [VersionController],
  providers: [VersionService],
})
export class VersionModule {}
