import { Controller, HttpCode, Post, UseInterceptors } from '@nestjs/common';
import { TerminalService } from './terminal.service';
import { apiInterceptor } from 'src/util/api.interceptor';
import { apiReqJson } from 'src/util/api.decrypto';

@Controller('terminal')
@UseInterceptors(apiInterceptor)
export class TerminalController {
  constructor(private readonly terminalService: TerminalService) { }

  @Post('create')
  @HttpCode(200)
  async create(@apiReqJson() reqJson) {
    return await this.terminalService.create(reqJson);
  }

  @Post('findOne')
  @HttpCode(200)
  async findOne(@apiReqJson() reqJson) {
    return await this.terminalService.findOne(reqJson);
  } 


  @Post('findTerminalConfig')
  @HttpCode(200)
  async findTerminalConfig(@apiReqJson() reqJson) {
    return await this.terminalService.findTerminalConfig(reqJson)
  }

  @Post('createLog')
  @HttpCode(200)
  async createLog(@apiReqJson() reqJson) {
    return await this.terminalService.createLog(reqJson)
  }

  @Post('findclose')
  @HttpCode(200)
  async findclose(@apiReqJson() reqJson) {
    return await this.terminalService.findclose(reqJson)
  }


}
