import { Controller, HttpCode, Post, UseGuards, UseInterceptors, SetMetadata } from '@nestjs/common';
import { DeviceService } from './device.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { GuardGuard } from 'src/yunwei/jwtauth/guard/guard.guard';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { YunweiPipe } from 'src/util/yunwei.pipe';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';

@Controller('device')
@UseGuards(GuardGuard)
@UseInterceptors(YunweiInterceptor)
export class DeviceController {
  constructor(private readonly deviceService: DeviceService) { }

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async create(@YunweiReqJson() createDeviceDto: CreateDeviceDto) {
    return await this.deviceService.create(createDeviceDto);
  }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async find(@YunweiReqJson() reqJson) {
    return await this.deviceService.find();
  }


  @Post('update')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async update(@YunweiReqJson() reqJson) {
    return await this.deviceService.update(reqJson);
  }

  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level', 0)
  async remove(@YunweiReqJson() reqJson) {
    return this.deviceService.remove(reqJson);
  }
}
