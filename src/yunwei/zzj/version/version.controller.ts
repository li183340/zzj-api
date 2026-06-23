import { Controller, HttpCode, Post, UseGuards, UseInterceptors, SetMetadata, UploadedFile, Body } from '@nestjs/common';
import { VersionService } from './version.service';
import { CreateVersionDto } from './dto/create-version.dto';
import { GuardGuard } from 'src/yunwei/jwtauth/guard/guard.guard';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { apiReqJson } from 'src/util/api.decrypto';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';
import { FileInterceptor } from '@nestjs/platform-express';
import { YunweiPipe } from 'src/util/yunwei.pipe';

@Controller('version')
@UseGuards(GuardGuard)
@UseInterceptors(YunweiInterceptor)
export class VersionController {
  constructor(private readonly versionService: VersionService) { }

  @Post('create')
  @HttpCode(200)
  @SetMetadata('level',0)
  async create(@YunweiReqJson(YunweiPipe) reqJson: CreateVersionDto) {
    return await this.versionService.create(reqJson);
  }

  @Post('find')
  @HttpCode(200)
  @SetMetadata('level',3)
  async find(@YunweiReqJson() reqJson) {
    return await this.versionService.find();
  }

  
  @Post('remove')
  @HttpCode(200)
  @SetMetadata('level',0)
  async remove(@YunweiReqJson() reqJson) {
    return await this.versionService.remove(reqJson);
  }

  @Post('file')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('file'))
  @SetMetadata('level', 0)
  async upload(@UploadedFile() file, @Body() body) {
    const filePath = file.path;
    const filepath = filePath.indexOf('\\') != -1 ? filePath.split('\\') : filePath.split('/');
    return this.versionService.updata(filepath, body.dirName);
  }

}
