import { diskStorage } from 'multer';
import {
  extname,
  join,
} from 'path';

import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';

import { JwtauthModule } from '../jwtauth/jwtauth.module';
import { MyRedisModule } from '../redis/redis.module';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { mkdirSync } from 'fs';

@Module({
  imports:[
    MulterModule.register({
      storage: diskStorage({
        destination: ((req, file, callback) => {
          if (process.env.file.indexOf('\\') != -1) {
            mkdirSync(`${process.env.file}\\${req.body.dirName}`, { recursive: true })
            return callback(null, `${process.env.file}\\${req.body.dirName}`)
          } else {
            mkdirSync(`${process.env.file}/${req.body.dirName}`, { recursive: true })
            return callback(null, `${process.env.file}/${req.body.dirName}`)
          }
        }),
        filename: (_, file, callback) => {
          const fileName = Buffer.from(file.originalname, 'latin1').toString('utf-8');
          return callback(null, fileName)
        }
      })
    }),
    JwtauthModule,
    MyRedisModule],
  controllers: [UploadController],
  providers: [UploadService]
})
export class UploadModule {}
