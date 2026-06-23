import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Auth } from './entities/auth.entity';
import { User } from '../user/entities/user.entity';
import { MyRedisModule } from '../../redis/redis.module';

@Module({
  imports: [TypeOrmModule.forFeature([Auth, User], 'zzj'), JwtauthModule, MyRedisModule],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule { }
