import { Observable } from 'rxjs';
import { yunweiEncryption } from 'src/util/cryptoJs';
import uselogs from 'src/util/log';
import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { JwtauthService } from '../jwtauth.service';
import { RedisService } from 'src/yunwei/redis/redis.service';

@Injectable()
export class GuardGuard implements CanActivate {
  constructor(
    private reflector: Reflector, 
    private readonly jwtAutoService: JwtauthService,
    private readonly redisService: RedisService
  ) { }
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const method = context.switchToHttp().getRequest<Request>().url.split('/')[2]
    const auth = this.reflector.get('level', context.getHandler())
    const apiAuth = await this.redisService.getValue('apiAuth')
    const headers = context.switchToHttp().getRequest<Request>().headers as any
    if(apiAuth){
      if (headers.authorization) {
        return this.jwtAutoService.verifyAccessToken(headers.authorization).then(res => {
          uselogs.uselogsyunwei('操作用户：', res)
          uselogs.uselogsyunwei('分割：', ['-------------------------------------------------'])
          if (res.error) {
            throw new HttpException({ response: yunweiEncryption({ response: "登陆已过期" }).data, code: -1, msg: "失败" }, HttpStatus.FORBIDDEN)
          } else {
            
            if (auth >= res.level) {
              return true
            } else {
              throw new HttpException({ response: yunweiEncryption({ response: "权限不足" }).data, code: -1, msg: "失败" }, HttpStatus.UNAUTHORIZED)
            }
          }
        })
      } else {
        throw new HttpException({ response: yunweiEncryption({ response: "非法请求" }).data, code: -1, msg: "失败" }, HttpStatus.FORBIDDEN)
      }
    }else{
      throw new HttpException({ response: yunweiEncryption({ response: "权限不足" }).data, code: -1, msg: "失败" }, HttpStatus.UNAUTHORIZED)
    }
    
  }
}