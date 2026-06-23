import {
  MoreThanOrEqual,
  Repository,
} from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { User } from '../user/entities/user.entity';
import { CreateAuthDto } from './dto/create-auth.dto';
import { Auth } from './entities/auth.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Auth, 'zzj') private readonly authRepository: Repository<Auth>,
    @InjectRepository(User, 'zzj') private readonly userRepository:Repository<User>
  ) { }

  async create(createAuthDto: CreateAuthDto) {
    try {
      const auth = new Auth()
      auth.name = createAuthDto.name
      auth.authMenu = createAuthDto.authMenu
      auth.level = createAuthDto.level
      await this.authRepository.save(auth)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findAll(reqJson) {
    try {
      const auth = await this.authRepository.find({ where: { level:MoreThanOrEqual(reqJson.level) } })
      return { response: { response: auth }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(id: number) {
    try {
      const auth = await this.authRepository.findOne({ where: { id } })
      return { response: { response: auth }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      let old = await this.authRepository.findOne({where:{id:reqJson.id}})
      if(old.level==reqJson.level){
        await this.authRepository.save(reqJson)
      }else{
        await this.authRepository.save(reqJson)
         let user = await this.userRepository.find({where:{roleId:reqJson.id},select:['id','level']})
         await Promise.all(user.map(async item=>{
            await this.userRepository.update(item.id,{level:reqJson.level})
         }))
      }
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(id: number) {
    try {
      const user = await this.userRepository.findOne({where:{roleId:id}})
      if(user){
        return { response: { response: "请先删除绑定的账号" }, ok: false }
      }else{
        await this.authRepository.delete(id)
        return { response: { response: "操作成功" }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
