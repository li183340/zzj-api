import type { Response } from 'express';

import {
  Controller,
  Post,
  HttpCode,
  Query,
  Res,
  UseInterceptors,
} from '@nestjs/common';

import { VersionService } from './version.service';
import { apiInterceptor } from 'src/util/api.interceptor';
import { apiReqJson } from 'src/util/api.decrypto';

@Controller('version')
@UseInterceptors(apiInterceptor)
export class VersionController {
  constructor(private readonly versionService: VersionService) {}

  @Post('downLoadfile')
  @HttpCode(200)
  async downLoad(@apiReqJson() reqJson) {
    return  await this.versionService.downLoad(reqJson)
  }
 
}
