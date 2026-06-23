import { Injectable } from '@nestjs/common';
import { CreateVersionDto } from './dto/create-version.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Version } from './entities/version.entity';
import * as moment from 'moment';


@Injectable()
export class VersionService {
  constructor(
    @InjectRepository(Version, 'zzj') private readonly versionRepository: Repository<Version>
  ) { }

  async create(createVersionDto: CreateVersionDto) {
    try {
      const versions = new Version()
      versions.versions = createVersionDto.versions
      versions.description = createVersionDto.description
      versions.filename = createVersionDto.filename
      versions.status = 0
      await this.versionRepository.save(versions)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async find() {
    try {
      const versions = await this.versionRepository.find({ where: { status: 0 }, order: { id: 'DESC' } })
      return { response: { response: versions }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(reqJson) {
    try {
      await this.versionRepository.update(reqJson.id,{status:1})
      return { response: { response: '操作成功' }, ok: true }
     } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async updata(filepath, dirName) {
    try {
      return { response: { response: `/${dirName}/${filepath[filepath.length - 1]}` }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


}
