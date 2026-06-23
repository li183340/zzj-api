import { Module } from '@nestjs/common';
import { QuestionService } from './question.service';
import { QuestionController } from './question.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Question } from './entities/question.entity';
import { QuestionOption } from './entities/questionOption.entity';
import { Answer } from './entities/answer.entity';
import { JwtauthModule } from '../../jwtauth/jwtauth.module';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
@Module({
  imports:[TypeOrmModule.forFeature([Question,QuestionOption,Answer], 'zzj'),JwtauthModule,MyRedisModule],
  controllers: [QuestionController],
  providers: [QuestionService]
})
export class QuestionModule {}
