import { Controller, HttpCode, Post, SetMetadata, UseGuards, UseInterceptors } from '@nestjs/common';
import { TerminalService } from './terminal.service';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from 'src/yunwei/jwtauth/guard/guard.guard';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { YunweiPipe } from 'src/util/yunwei.pipe';
import { CreateTerminalPageMenuDto } from './dto/create-terminal-page-menu.dto';

@Controller('terminal')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class TerminalController {
  constructor(private readonly terminalService: TerminalService) { }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async find(@YunweiReqJson() reqJson) {
    return await this.terminalService.find(reqJson);
  }

  @Post('findOne')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findOne(@YunweiReqJson() reqJson) {
    return await this.terminalService.findOne(reqJson);
  }

  
  @Post('findLogs')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findLogs(@YunweiReqJson() reqJson) {
    return await this.terminalService.findLogs(reqJson);
  }

  @Post('findAllLogs')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAllLogs(@YunweiReqJson() reqJson) {
    return await this.terminalService.findAllLogs(reqJson);
  }

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async update(@YunweiReqJson() reqJson) {
    return await this.terminalService.update(reqJson)
  }
  
  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async remove(@YunweiReqJson() reqJson) {
    return await this.terminalService.remove(reqJson)
  }


  @Post('createConfig')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async createConfig(@YunweiReqJson() reqJson) {
    return await this.terminalService.createConfig(reqJson)
  }

  @Post('updateConfig')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async updateConfig(@YunweiReqJson() reqJson) {
    return await this.terminalService.updateConfig(reqJson)
  }
  @Post('removeConfig')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async removeConifig(@YunweiReqJson() reqJson) {
    return await this.terminalService.removeConifig(reqJson)
  }


  @Post('createPageMenu')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async createPageMenu(@YunweiReqJson() reqJson) {
    return await this.terminalService.createPageMenu(reqJson)
  }


  @Post('findPageMenu')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findPageMenu(@YunweiReqJson() reqJson) {
    return await this.terminalService.findPageMenu(reqJson)
  }

  @Post('updatePageMenu')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async updatePageMenu(@YunweiReqJson() reqJson) {
    return await this.terminalService.updatePageMenu(reqJson)
  }

  @Post('removePageMenu')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async removePageMenu(@YunweiReqJson() reqJson) {
    return await this.terminalService.removePageMenu(reqJson)
  }


  @Post('createBanner')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async createBanner(@YunweiReqJson() reqJson) {
    return await this.terminalService.createBanner(reqJson);
  }

  @Post('findBanner')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findBanner(@YunweiReqJson() reqJson) {
    return await this.terminalService.findBanner(reqJson);
  }



  @Post('updateBanner')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async updateBanner(@YunweiReqJson() reqJson) {
    return await this.terminalService.updateBanner(reqJson);
  }

  @Post('removeBanner')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async removeBanner(@YunweiReqJson() reqJson) {
    return await this.terminalService.removeBanner(reqJson);
  }


  @Post('createDevice')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async createDevice(@YunweiReqJson() reqJson) {
    return await this.terminalService.createDevice(reqJson);
  }

  @Post('removeDevice')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async removeDevice(@YunweiReqJson() reqJson) {
    return await this.terminalService.removeDevice(reqJson);
  }

  @Post('findclose')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async findclose(@YunweiReqJson() reqJson) {
    return await this.terminalService.findclose(reqJson);
  }

  @Post('updateclose')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async updateclose(@YunweiReqJson() reqJson) {
    return await this.terminalService.updateclose(reqJson);
  }

}
