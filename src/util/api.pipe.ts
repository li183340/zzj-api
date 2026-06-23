import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { apiEncryption} from 'src/util/cryptoJs';

import {
  ArgumentMetadata,
  HttpException,
  HttpStatus,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()

export class ApiPipe implements PipeTransform {
 async transform(value: any, metadata: ArgumentMetadata) {
    const DTO = plainToInstance(metadata.metatype,value)
    const err = await validate(DTO)
    if(err.length>0){
      throw new HttpException({response:apiEncryption({response:"入参错误"}).data,ok:false},HttpStatus.BAD_REQUEST)
    }else{
      return value;
    }
  }
}




