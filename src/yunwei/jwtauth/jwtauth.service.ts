import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from '../redis/redis.service';
@Injectable()
export class JwtauthService {
  constructor(private readonly jwtService: JwtService,private readonly redisService:RedisService) { }

  async generateAccessToken(payload: any) {
    this.redisService.setValue('userName',payload.userName,900)
    const token = this.jwtService.sign(payload);
     return  token
   }
 
  async verifyAccessToken(token: string) {
    try{
      const payload  =  await this.jwtService.verifyAsync(token)
      const userName = await this.redisService.getValue('userName')
      if(userName){
        this.redisService.setValue('userName',payload.userName,900)
        return payload
      }else{
        return {error:"登录过期"}
      }
      
    }catch(err){
      return {error:err.toString()}
    }
   }
}
