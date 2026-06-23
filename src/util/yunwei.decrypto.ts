import type { Request } from 'express';

import {
  createParamDecorator,
  ExecutionContext,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import { yunweiEncryption, yunweiDecrypt } from './cryptoJs';
import uselogs from './log';

export const YunweiReqJson = createParamDecorator((data: string, ctx: ExecutionContext) => {
    try{
        const req = ctx.switchToHttp().getRequest<Request>()
        const body = req.body
        let requestJson = yunweiDecrypt(body)
        uselogs.uselogsyunwei('入参：',requestJson)
        uselogs.uselogsyunwei('分割',['--------------------------------------------------------------------------'])
        return requestJson
    }catch(err){
        throw new HttpException({ response: yunweiEncryption({ response: "非法请求" }).data, code: -1, msg: "失败" }, HttpStatus.FORBIDDEN)
    }
   
})
