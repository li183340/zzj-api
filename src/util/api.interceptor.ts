import { from, Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { apiEncryption } from './cryptoJs';
import uselogs from './log';
import { RedisService } from 'src/yunwei/redis/redis.service';

interface Data<T> {
  response: string
}
@Injectable()
export class apiInterceptor<T> implements NestInterceptor {
  constructor(
    private readonly redisService: RedisService
  ) { }
  intercept(context: ExecutionContext, next: CallHandler): Observable<Data<T>> {
    return next.handle().pipe(
      switchMap(response => {
        return from(this.redisService.getValue('apiAuth')).pipe(
          map(apiAuth => {
            try {
              if (apiAuth) {
                let ResJson = apiEncryption(response.response)
                uselogs.uselogsapi('出参：', response.response)//日志
                uselogs.uselogsapi('分割', '--------------------------------------------------------------------------')//日志
                if (response.ok) {
                  return {//响应出参格式化
                    response: ResJson.data,
                    code: 0,
                    msg: '成功'
                  }
                } else {
                  return {//响应出参格式化
                    response: ResJson.data,
                    code: -1,
                    msg: '错误'
                  }
                }
              } else {
                return {//响应出参格式化
                  response: apiEncryption({response:"没有接口权限"}).data,
                  code: -1,
                  msg: '错误'
                }
              }

            } catch (err) {
              uselogs.uselogserror('出参：', err.toString())
              uselogs.uselogserror('分割', '--------------------------------------------------------------------------')//日志
              return {//响应出参格式化
                response: apiEncryption({ response: err.toString() }).data,
                code: -1,
                msg: '错误'
              }
            }
          })
        )
      })
    )
  }
}
