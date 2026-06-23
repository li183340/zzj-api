import { join } from 'path';
import { Version } from 'src/yunwei/zzj/version/entities/version.entity';
import { Repository } from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as dotenv from 'dotenv'

dotenv.config({path:'.file'})
@Injectable()
export class VersionService {
  constructor(
    @InjectRepository(Version, 'zzj') private readonly versionRepository: Repository<Version>
  ) { }

  async downLoad(reqJson) {
    try{
      const version = await this.versionRepository.findOne({ where: { versions: reqJson.versions } })
      //查数据库对应版本的文件名
      let file = version.filename
      return {response:{response:file},ok:true}
    }catch(err){
      return {response:{response:err.toString()},ok:false}
    }
    
  }
}
