import { Controller, UseGuards, Post, UseInterceptors, SetMetadata, HttpCode } from '@nestjs/common';
import { QuestionService } from './question.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { YunweiPipe } from 'src/util/yunwei.pipe';
@Controller('question')
@UseGuards(GuardGuard)
@UseInterceptors(YunweiInterceptor)
export class QuestionController {
  constructor(private readonly questionService: QuestionService) { }

  @Post('createQuestion')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async createQuestion(@YunweiReqJson(YunweiPipe) reqJson: CreateQuestionDto) {
    return await this.questionService.createQuestion(reqJson);
  }


  @Post('findAllQuestion')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAllQuestion() {
    return await this.questionService.findAllQuestion();
  }

  @Post('findOneQuestion')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async findOneQuestion(@YunweiReqJson() reqJson) {
    return await this.questionService.findOneQuestion(reqJson.id);
  }

  @Post('findAllAnswer')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAllAnswer(@YunweiReqJson() reqJson) {
    return await this.questionService.findAllAnswer();
  }


  @Post('delQuestion')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async delQuestion(@YunweiReqJson() reqJson) {
    return this.questionService.delQuestion(reqJson.id);
  }
}
