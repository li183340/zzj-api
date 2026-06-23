import * as dotenv from 'dotenv';

import { Module } from '@nestjs/common';

import { SocketsService } from './sockets.service';

dotenv.config({path:'.sql'})

@Module({
  imports:[],
  providers: [SocketsService],
})
export class SocketsModule {}
