import { YunweiInterceptor } from 'src/util/yunwei.interceptor';

import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  Res,
  SetMetadata,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { GuardGuard } from '../jwtauth/guard/guard.guard';
import { UploadService } from './upload.service';
import { join } from 'path';
import { Response } from 'express'
import * as dotenv from 'dotenv'

dotenv.config({ path: '.file' })

@Controller('upload')
@UseInterceptors(YunweiInterceptor)
export class UploadController {
  constructor(private readonly uploadService: UploadService) { }

  @Post('file')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @UseInterceptors(FileInterceptor('file'))
  @SetMetadata('level', 2)
  async upload(@UploadedFile() file, @Body() body) {
    const filePath = file.path;
    const filepath = filePath.indexOf('\\') != -1 ? filePath.split('\\') : filePath.split('/');
    return this.uploadService.updata(filepath, body.dirName);
  }

  
}
