import { Injectable } from '@nestjs/common';
import puppeteer from 'puppeteer';

import * as dotenv from 'dotenv'
import uselogs from 'src/util/log'
import { InjectRepository } from '@nestjs/typeorm';
import { SELF_HELP_ELECTRONIC } from './enities/invoice.entity';
import { Between, Repository } from 'typeorm';
import { HttpsProxyAgent } from 'https-proxy-agent';
import axios from 'axios';
import { createWriteStream, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { axiosPost } from 'src/util/request';
dotenv.config({ path: '.file' })
@Injectable()
export class InvoiceService {
  constructor(
    @InjectRepository(SELF_HELP_ELECTRONIC, 'oraclepacs2') private readonly electronicRepository: Repository<SELF_HELP_ELECTRONIC>
  ) { }



  async find(reqJson) {
    try {
      const startTime = new Date(reqJson.startTime);
      const endTime = new Date(reqJson.endTime);
      console.log(startTime, endTime);
      const list = await this.electronicRepository.find({
        where: {
          SICK_ID: reqJson.SICK_ID,
          SETTLE_DATE: Between(startTime, endTime)
        }
      });
      console.log(list);
      return { response: {response:list},ok:true }
    } catch (err) {
      return { response:{response: err.toString()}, ok:false }
    }

  }

  async down(reqJson) {
    const reqList = Array.isArray(reqJson) ? reqJson : [reqJson];
    const urls: string[] = [];
    for (const item of reqList) {
      const downRes = await this.downSingleInner(item);
      urls.push(downRes.response);
    }
    return { response: { response: urls }, ok: true };
  }


  private async downSingleInner(reqJson) {
    try	{
      let info = await axiosPost('http://localhost:8299/xw/invoice/down',{},reqJson)
      return info
    }catch(err){
      return { response: err.toString(), code: -1, msg: '失败' };
    }
  }


}
