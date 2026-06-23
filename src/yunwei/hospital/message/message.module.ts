import { Module } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageController } from './message.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
@Module({
  imports:[TypeOrmModule.forFeature([Message], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [MessageController],
  providers: [MessageService]
})
export class MessageModule {}