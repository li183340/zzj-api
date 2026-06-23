import './load-env';
import { join } from 'path';

import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';

import { YunweiModule } from './yunwei/yunwei.module';
import { ApiModule } from './api/api.module';

async function bootstrapYunwei() {
  const app = await NestFactory.create<NestExpressApplication>(YunweiModule,{cors:true});
  app.useStaticAssets(join(__dirname,'../', 'file'), {
    prefix: '/yunweifile'
  })
  app.useStaticAssets(join(__dirname,'../../', 'houtai'), {
    prefix: '/houtai'
  })
  app.setGlobalPrefix('/yunwei')
  await app.listen(8998);
}

async function bootstrapZzj() {
  const app = await NestFactory.create<NestExpressApplication>(ApiModule,{cors:true});
  app.useStaticAssets(join(__dirname,'../', 'file'), {
    prefix: '/apifile'
  })
  app.useStaticAssets(join(__dirname,'../../', 'web'), {
    prefix: '/web'
  })
  app.setGlobalPrefix('/api')
  await app.listen(8999);
}

bootstrapYunwei();
bootstrapZzj()