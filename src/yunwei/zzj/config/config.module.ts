import { Module } from '@nestjs/common';
import { ConfigService } from './config.service';
import { ConfigController } from './config.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Config } from './entities/config.entity';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { Config_Page_Menu } from './entities/conifg-page-menu';
import { Banner } from './entities/banner.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Config,Config_Page_Menu,Banner], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [ConfigController],
  providers: [ConfigService],
})

export class ConfigModule {}
