import {
  Controller,
  HttpCode,
  Post,
  SetMetadata,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { GuidanceService } from './guidance.service';

@Controller('guidance')
@UseInterceptors(YunweiInterceptor)
@UseGuards(GuardGuard)
export class GuidanceController {
  constructor(private readonly guidanceService: GuidanceService) {}

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async create(@YunweiReqJson() reqJson: any) {
    return await this.guidanceService.create(reqJson);
  }

  @Post('findAll')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findAll(@YunweiReqJson() reqJson: { campusId: number; gender?: string }) {
    return await this.guidanceService.findAll(reqJson);
  }

  @Post('findOne')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findOne(@YunweiReqJson() reqJson: { id: number }) {
    return await this.guidanceService.findOne(reqJson);
  }

  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async update(@YunweiReqJson() reqJson: any) {
    return await this.guidanceService.update(reqJson);
  }

  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async remove(@YunweiReqJson() reqJson: { id: number }) {
    return await this.guidanceService.remove(reqJson);
  }

  @Post('setDepts')
  @HttpCode(200)
  @SetMetadata('level', 2)
  async setDepts(@YunweiReqJson() reqJson: { bodyPartId: number; deptIds: number[] }) {
    return await this.guidanceService.setDepts(reqJson);
  }
}
