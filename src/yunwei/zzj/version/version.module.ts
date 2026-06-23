import { Module } from '@nestjs/common';
import { VersionService } from './version.service';
import { VersionController } from './version.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Version } from './entities/version.entity';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { mkdirSync } from 'fs';
import * as moment from 'moment';
import { extname } from 'path';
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
    TypeOrmModule.forFeature([Version], 'zzj'),MyRedisModule,JwtauthModule],
  controllers: [VersionController],
  providers: [VersionService],
})
export class VersionModule {}
