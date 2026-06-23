import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Auth } from '../auth/entities/auth.entity';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { MyRedisModule } from '../../redis/redis.module';
import { User } from './entities/user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
@Module({
  imports: [ TypeOrmModule.forFeature([User, Auth], 'zzj'), JwtauthModule, MyRedisModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule { }
