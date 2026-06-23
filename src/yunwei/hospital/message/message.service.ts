import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';

@Injectable()
export class MessageService {

  constructor(@InjectRepository(Message, 'zzj') private readonly messageRepository: Repository<Message>) { }

  async create(reqJson){
    try{
      const message = new Message()
      message.route = reqJson.route
      message.status = reqJson.status
      message.text = reqJson.text
      await this.messageRepository.save(message)
      return {response:{response:"操作成功"},ok:true}
    }catch(err){
      return {response:{response:err.toString()},ok:false}
    }
  }

  async findAll() {
    try {
      const message = await this.messageRepository.find()
      return { response: { response: message }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(id) {
    try {
      const message = await this.messageRepository.findOne({ where: { id: id } })
      return { response: { response: message }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      await this.messageRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async del(reqJson){
    try{
      await this.messageRepository.delete(reqJson.id)
      return { response: { response: "操作成功" }, ok: true }
    }catch(err){
      return { response: { response: err.toString() }, ok: false }
    }
  }

}
