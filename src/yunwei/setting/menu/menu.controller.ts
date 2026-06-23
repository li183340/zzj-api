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
import { CreateMenuDto } from './dto/create-menu.dto';
import { MenuService } from './menu.service';

@Controller('menu')
@UseInterceptors(YunweiInterceptor)
export class MenuController {
  constructor(private readonly menuService: MenuService) { }

  @Post('create')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 0)
  async create(@YunweiReqJson(YunweiPipe) createMenuDto: CreateMenuDto) {
    return await this.menuService.create(createMenuDto);
  }

  @Post('findAll')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 3)
  async findAll(@YunweiReqJson() reqJson) {
    return await this.menuService.findAll(reqJson);
  }

  @Post('findOne')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 3)
  async findOne(@YunweiReqJson() reqJson) {
    return await this.menuService.findOne(reqJson.id);
  }


  @Post('update')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 0)
  async update(@YunweiReqJson() reqJson) {
    return await this.menuService.update(reqJson);
  }

  @Post('remove')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 0)
  async remove(@YunweiReqJson() reqJson) {
    return await this.menuService.remove(reqJson.id);
  }


  @Post('setLevel')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 0)
  async setLevel(@YunweiReqJson() reqJson){
    return await this.menuService.setLevel(reqJson)
  }

  @Post('getLevel')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 2)
  async getLevel(@YunweiReqJson() reqJson){
    return await this.menuService.getLevel(reqJson)
  }

  @Post('removeLevel')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 0)
  async removeLevel(@YunweiReqJson() reqJson){
    return await this.menuService.removeLevel(reqJson)
  }


  @Post('createApiAuth')
  @HttpCode(200)
  async createApiAuth(@YunweiReqJson() reqJson){
    return await this.menuService.createApiAuth(reqJson)
  }
}
