import { Controller, Post, HttpCode, UseInterceptors, UseGuards, SetMetadata } from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';


@Controller('message')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class MessageController {
  constructor(private readonly messageService: MessageService) { }

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async create(@YunweiReqJson() reqJson){
    return await this.messageService.create(reqJson)
  }

  @Post('findAll')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAll(){
    return await this.messageService.findAll()
  }

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async update(@YunweiReqJson() reqJson){
      return await this.messageService.update(reqJson)
  }

  @Post('del')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async del(@YunweiReqJson() reqJson){
    return await this.messageService.del(reqJson)
  }
}
