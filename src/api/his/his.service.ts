import { Injectable } from '@nestjs/common';
import { hisDecrypt, hisEncryption } from 'src/util/cryptoJs';
import * as dotenv from 'dotenv';
import { axiosPost } from 'src/util/request';
import uselogs from 'src/util/log'
const X2JS = require('x2js')

dotenv.config({ path: '.his' })
@Injectable()
export class HisService {

  async getHis(reqJson) {
    try {
      uselogs.uselogshis("his入参：", reqJson)
      let hisResponse = await axiosPost(
        process.env.hisurl,
        { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        { inputjson: JSON.stringify(reqJson) }
      )
      uselogs.uselogshis("his出参XML：", hisResponse)
      let responseJson = new X2JS().xml2js(hisResponse)
      let json = JSON.parse(responseJson.string.__text)
      uselogs.uselogshis("his出参JSON：", json)

      if (json.msgCode == 0) {
        return { response: { response: json }, ok: true }
      } else {
        return { response: { response: json }, ok: false }
      }
    } catch (err) {
      uselogs.uselogserror('his:', err.toString())
      return { response: { response: "请求HIS错误，请联系医院" }, ok: false }
    }
  }

  

  async his(reqJson) {
    try {
      uselogs.uselogshis("his入参：", reqJson)
      let hisResponse = await axiosPost(
        process.env.hisurl,
        { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        { inputjson: JSON.stringify(reqJson) }
      )
      uselogs.uselogshis("his出参XML：", hisResponse)
      let responseJson = new X2JS().xml2js(hisResponse)
      let json = JSON.parse(responseJson.string.__text)
      uselogs.uselogshis("his出参JSON：", json)

      if (json.msgCode == 0) {
        return { response: json, ok: true }
      } else {
        return { response: json, ok: false }
      }
    } catch (err) {
      uselogs.uselogserror('his:', err.toString())
      return { response: "请求HIS错误，请联系医院" , ok: false }
    }
  }

 



}
