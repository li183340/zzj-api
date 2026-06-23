import { Controller, Post, UseGuards, UseInterceptors, HttpCode, SetMetadata } from '@nestjs/common';
import { ConfigService } from './config.service';
import { CreateConfigDto } from './dto/create-config.dto';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { GuardGuard } from 'src/yunwei/jwtauth/guard/guard.guard';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiPipe } from 'src/util/yunwei.pipe';
import { CreateConfigPageMenuDto } from './dto/create-config-page-menu.dto';

@Controller('config')
@UseGuards(GuardGuard)
@UseInterceptors(YunweiInterceptor)
export class ConfigController {
  constructor(private readonly configService: ConfigService) { }

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async create(@YunweiReqJson(YunweiPipe) reqJson: CreateConfigDto) {
    return await this.configService.create(reqJson);
  }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async find(@YunweiReqJson() reqJson) {
    return await this.configService.find();
  }


  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async update(@YunweiReqJson() reqJson) {
    return await this.configService.update(reqJson);
  }

  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async remove(@YunweiReqJson() reqJson) {
    return await this.configService.remove(reqJson);
  }

  @Post('createPageMenu')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async createPageMenu(@YunweiReqJson(YunweiPipe) reqJson: CreateConfigPageMenuDto) {
    return await this.configService.createPageMenu(reqJson)
  }

  @Post('findPageMenu')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findPageMenu(@YunweiReqJson() reqJson) {
    return await this.configService.findPageMenu(reqJson)
  }

  @Post('findOnePageMenu')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findOnePageMenu(@YunweiReqJson() reqJson) {
    return await this.configService.findOnePageMenu(reqJson)
  }

  @Post('updatePageMenu')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async updatePageMenu(@YunweiReqJson() reqJson) {
    return await this.configService.updatePageMenu(reqJson)
  }

  @Post('removePageMenu')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async removePageMenu(@YunweiReqJson() reqJson) {
    return await this.configService.removePageMenu(reqJson)
  }

  @Post('createBanner')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async createBanner(@YunweiReqJson() reqJson) {
    return await this.configService.createBanner(reqJson);
  }

  @Post('findBanner')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async findBanner(@YunweiReqJson() reqJson) {
    return await this.configService.findBanner();
  }



  @Post('updateBanner')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async updateBanner(@YunweiReqJson() reqJson) {
    return await this.configService.updateBanner(reqJson);
  }

  @Post('removeBanner')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async removeBanner(@YunweiReqJson() reqJson) {
    return await this.configService.removeBanner(reqJson.id);
  }


}
