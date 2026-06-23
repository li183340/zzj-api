import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode } from '@nestjs/common';
import { CyjsService } from './cyjs.service';
import { CreateCyjDto } from './dto/create-cyj.dto';
import { UpdateCyjDto } from './dto/update-cyj.dto';
import { apiReqJson } from 'src/util/api.decrypto';

@Controller('cyjs')
export class CyjsController {
  constructor(private readonly cyjsService: CyjsService) {}

    @Post('createYb')
    @HttpCode(200)
    async createYb(@apiReqJson() reqJson) {
      return await this.cyjsService.createYb(reqJson)
    }
  
}
