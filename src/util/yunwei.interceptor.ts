import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { yunweiEncryption } from './cryptoJs';
import uselogs from './log';

interface Data<T> {
  response: string
}
@Injectable()
export class YunweiInterceptor<T> implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Data<T>> {
    return next.handle().pipe(map(response => {
      try{
        let ResJson = yunweiEncryption(response.response)
        uselogs.uselogsyunwei('出参：', response.response)//日志
        uselogs.uselogsyunwei('分割',['--------------------------------------------------------------------------'])//日志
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
      }catch(err){
        uselogs.uselogserror('出参：',err.toString())
        uselogs.uselogserror('分割','--------------------------------------------------------------------------')//日志
        return {//响应出参格式化
          response: err.toString(),
          code: -1,
          msg: '错误'
        }
        

      }
     

    }));
  }
}
