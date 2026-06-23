import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiPipe } from 'src/util/yunwei.pipe';
import {
  Body,
  Controller,
  HttpCode,
  Post,
  Req,
  SetMetadata,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';


@Controller('user')
@UseInterceptors(YunweiInterceptor)
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) { }

  @Post('sign')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 1)
  async create(@YunweiReqJson(YunweiPipe) createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }

  @Post('login')
  @HttpCode(200)
  async login(@YunweiReqJson() reqJson, @Req() request) {
    const realIp = request.headers['x-real-ip'] || request.connection.remoteAddress;
    return await this.userService.login(reqJson, realIp)
  }

  @Post('code')
  @HttpCode(200)
  async getCode(@YunweiReqJson() reqJson) {
    const keyCode = reqJson.keyCode;
    return await this.userService.getCode(keyCode)
  }

  @Post('findAll')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 1)
  async findAll(@YunweiReqJson() reqJson) {
    return await this.userService.findAll(reqJson)
  }

  @Post('findOne')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 1)
  async findOne(@YunweiReqJson() reqJson) {
    return await this.userService.findOne(reqJson)
  }

  @Post('remove')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 1)
  async remove(@YunweiReqJson() reqJson) {
    return await this.userService.remove(reqJson)
  }

  @Post('updatePassword')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 3)
  async updatePassword(@YunweiReqJson() reqJson) {
    return await this.userService.updatePassword(reqJson)
  }

  @Post('update')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 3)
  async update(@YunweiReqJson() reqJson) {
    return await this.userService.update(reqJson)
  }

  @Post('signOut')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 3)
  async signOut(@YunweiReqJson() reqJson) {
    return await this.userService.signOut(reqJson)
  }

  @Post('findApiAuth')
  @HttpCode(200)
  async findApiAuth(@YunweiReqJson() reqJson) {
    return await this.userService.findApiAuth(reqJson)
  }

}
