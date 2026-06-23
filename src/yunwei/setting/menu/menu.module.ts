import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Auth } from '../auth/entities/auth.entity';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { Menu } from './entities/menu.entity';
import { MenuController } from './menu.controller';
import { MenuService } from './menu.service';
import { Level } from './entities/level.entity';
import { MyRedisModule } from '../../redis/redis.module';

@Module({
  imports:[TypeOrmModule.forFeature([Menu,Auth,Level], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [MenuController],
  providers: [MenuService]
})
export class MenuModule {}
