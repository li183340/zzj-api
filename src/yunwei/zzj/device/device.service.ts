import { Injectable } from '@nestjs/common';
import { CreateDeviceDto } from './dto/create-device.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './entities/device.entity';

@Injectable()
export class DeviceService {
  constructor(
    @InjectRepository(Device, 'zzj') private readonly deviceRepository: Repository<Device>
  ) { }


  async create(createDeviceDto: CreateDeviceDto) {
    try {
      const device = new Device()
      device.baud = createDeviceDto.baud
      device.value = createDeviceDto.value
      device.name = createDeviceDto.name
      device.portcom = createDeviceDto.portcom
      device.identify = createDeviceDto.identify
      device.model = createDeviceDto.model
      await this.deviceRepository.save(device)
      return { response: { response: '操作成功' }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async find() {
    try {
      const device = await this.deviceRepository.find()
      return { response: { response: device }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      await this.deviceRepository.save(reqJson)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(reqJson) {
    try {
      await this.deviceRepository.delete(reqJson.id)
      return { response: { response: '操作成功' }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
