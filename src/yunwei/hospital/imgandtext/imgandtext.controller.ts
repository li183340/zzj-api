import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiPipe } from 'src/util/yunwei.pipe';

import {
  Controller,
  HttpCode,
  Post,
  SetMetadata,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { CreateImgandtextDto } from './dto/create-imgandtext.dto';
import { ImgandtextService } from './imgandtext.service';

@Controller('imgandtext')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class ImgandtextController {
  constructor(private readonly imgandtextService: ImgandtextService) { }

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async create(@YunweiReqJson(YunweiPipe) createImgandtextDto: CreateImgandtextDto) {
    return await this.imgandtextService.create(createImgandtextDto);
  }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAll() {
    return await this.imgandtextService.findAll();
  }

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async update(@YunweiReqJson() reqJson) {
    return await this.imgandtextService.update(reqJson);
  }

  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async remove(@YunweiReqJson() reqJson) {
    return await this.imgandtextService.remove(reqJson);
  }

}
