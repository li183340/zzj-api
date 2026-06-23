import * as moment from 'moment';
import { Repository } from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateImgandtextDto } from './dto/create-imgandtext.dto';
import { ImgAndText } from './entities/imgandtext.entity';

@Injectable()
export class ImgandtextService {
  constructor(@InjectRepository(ImgAndText, 'zzj') private readonly imgandtextRepository: Repository<ImgAndText>) { }

  async create(createImgandtextDto: CreateImgandtextDto) {
    try {
      const imgandtext = new ImgAndText()
      imgandtext.title = createImgandtextDto.title
      imgandtext.text = createImgandtextDto.text
      imgandtext.create_time = moment().format("YYYY-MM-DD HH:mm:ss")
      await this.imgandtextRepository.save(imgandtext)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findAll() {
    try {
      const imgandtext = await this.imgandtextRepository.find()
      return { response: { response: imgandtext }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      await this.imgandtextRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(reqJson) {
    try {
      await this.imgandtextRepository.delete(reqJson.id)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
