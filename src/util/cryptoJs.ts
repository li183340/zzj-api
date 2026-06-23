import {
  AES,
  enc,
  mode,
  pad,
  md5
} from 'crypto-js';
import * as dotenv from 'dotenv';


dotenv.config({ path: '.key' })
export const yunweiDecrypt=(data:any) =>{
    let res = AES.decrypt(data.data, enc.Utf8.parse("NVZt21id6GkuzUwE"), { mode: mode.ECB, padding:pad.Pkcs7 }).toString(enc.Utf8)
    return JSON.parse(res);
}


export const yunweiEncryption=(requestJson:any) =>{
    let params ={data:AES.encrypt(enc.Utf8.parse(JSON.stringify(requestJson)), enc.Utf8.parse("NVZt21id6GkuzUwE"), { mode: mode.ECB, padding: pad.Pkcs7 })+''} 
    return  params
}

export const apiDecrypt = (data:any) =>{
  let res = AES.decrypt(data.data, enc.Utf8.parse("h2ytpVZq35BXcKJk"), { mode: mode.ECB, padding:pad.Pkcs7 }).toString(enc.Utf8)
  return JSON.parse(res);
}

export const apiEncryption= (requestJson:any) =>{
  let params ={data:AES.encrypt(enc.Utf8.parse(JSON.stringify(requestJson)), enc.Utf8.parse("h2ytpVZq35BXcKJk"), { mode: mode.ECB, padding: pad.Pkcs7 })+''} 
  return  params
}

export const hisEncryption=(key:string,data:string)=>{
  let params ={data:AES.encrypt(enc.Utf8.parse(data), enc.Utf8.parse(key), { mode: mode.ECB, padding: pad.Pkcs7 })+'' }
  return  params
}

export const hisDecrypt=(key:string,data:string)=>{
  let res = AES.decrypt(data, enc.Utf8.parse(key), { mode: mode.ECB, padding:pad.Pkcs7 }).toString(enc.Utf8)
  return JSON.parse(res);
}

export const apiAuthDecrypt = (data: any) => {
  let res = AES.decrypt(data, enc.Utf8.parse("FjLTSP8wNecxhR4K"), { mode: mode.ECB, padding: pad.Pkcs7 }).toString(enc.Utf8)
  return JSON.parse(res);
}








