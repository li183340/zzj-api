import type { Request } from 'express';

import {
  createParamDecorator,
  ExecutionContext,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import { apiDecrypt, apiEncryption } from './cryptoJs';
import uselogs from './log';

export const apiReqJson = createParamDecorator((data: string, ctx: ExecutionContext) => {
    try{
        const req = ctx.switchToHttp().getRequest<Request>()
        const body = req.body
        let requestJson = apiDecrypt(body)
        uselogs.uselogsapi('入参：',requestJson)
        uselogs.uselogsapi('分割',['--------------------------------------------------------------------------'])
        return requestJson
    }catch(err){
        throw new HttpException({ response: apiEncryption({ response: "非法请求" }).data, code: -1, msg: "失败" }, HttpStatus.FORBIDDEN)
    }
   
})
