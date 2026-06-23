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
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';


@Controller('auth')
@UseInterceptors(YunweiInterceptor)
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) { }

  @Post('create')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata('level', 1)
  async create(@YunweiReqJson(YunweiPipe) createAuthDto: CreateAuthDto) {
    return this.authService.create(createAuthDto);
  }

  @Post('findAll')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 3)
  async findAll(@YunweiReqJson() reqJson) {
    return await this.authService.findAll(reqJson)
  }

  @Post('findOne')
  @HttpCode(200)
  @SetMetadata("level", 3)
  async findOne(@YunweiReqJson() reqJson) {
    return await this.authService.findOne(reqJson.id)
  }

  @Post('update')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 1)
  async update(@YunweiReqJson() reqJson) {
    return await this.authService.update(reqJson)
  }

  @Post('remove')
  @HttpCode(200)
  @UseGuards(GuardGuard)
  @SetMetadata("level", 1)
  async remove(@YunweiReqJson() reqJson) {
    return await this.authService.remove(reqJson.id)
  }
}
