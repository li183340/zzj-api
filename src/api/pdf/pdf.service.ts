import { Injectable } from '@nestjs/common';
import * as dotenv from "dotenv"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import puppeteer from 'puppeteer';
import * as moment from 'moment'

dotenv.config({ path: '.file' })
@Injectable()
export class PdfService {

  async create(body) {
    try {
      const baseDir = process.env.file;
      const dateDir = moment().format('YYYYMMDD');
      const pdfDir = join(baseDir, 'pdf', dateDir);
      if (!existsSync(pdfDir)) {
        mkdirSync(pdfDir, { recursive: true });
      }

      let pdfArr = await Promise.all(body.list.map(async info => {
        // 给 items 添加序号
        info.items.forEach((item, index) => {
          item['no'] = index + 1;
        });
        // 分页处理，每 30 条为一组
        const pageSize = 30;
        const pageCount = Math.ceil(info.items.length / pageSize);
        // 统一模板路径
        const templatePath = join(baseDir, `${body.template}.html`)

        const htmlTemplate = readFileSync(templatePath).toString();
        const browser = await puppeteer.launch();
         let obj = {
              filename:info.filename,
              path:[]
          }
        for (let i = 0; i < pageCount; i++) {
          const pageItems = info.items.slice(i * pageSize, (i + 1) * pageSize);
          const pageInfo = { ...info, items: pageItems };
          let html = htmlTemplate.replace('let info', `let info=${JSON.stringify(pageInfo)};`);
          const page = await browser.newPage();
          await page.setContent(html);
          const pdfBuffer = await page.pdf();
          const pdfFileName = pageCount > 1
            ? `${info.filename}_${i + 1}.pdf`
            : `${info.filename}.pdf`;
          const pdfFilePath = join(pdfDir, pdfFileName);
          writeFileSync(pdfFilePath, new Uint8Array(pdfBuffer));
         
          obj.path.push(`${process.env.serverurl}/apifile/pdf/${dateDir}/${pdfFileName}`);
          await page.close();
        }
        await browser.close();
        return obj;
      }));
      return { response: pdfArr, code: 0, msg: "成功" };
    } catch (err) {
      return { response: err.toString(), code: -1, msg: "失败" };
    }
  }

  /**
   * 将 base64 转为图片并保存，返回图片访问地址
   * @param body.base64 必填，base64 字符串（可带 data:image/xxx;base64, 前缀）
   * @param body.filename 可选，文件名（不含扩展名），默认用时间戳
   */
  async base64ToImage(body: { base64: string; filename?: string }) {
    try {
      const baseDir = process.env.file;
      const dateDir = moment().format('YYYYMMDD');
      const imageDir = join(baseDir, 'image', dateDir);
      if (!existsSync(imageDir)) {
        mkdirSync(imageDir, { recursive: true });
      }

      let base64 = body.base64?.trim() || '';
      if (!base64) {
        return { response: null, code: -1, msg: 'base64 不能为空' };
      }

      // 去掉 data:image/xxx;base64, 前缀，得到纯 base64
      const match = base64.match(/^data:image\/(\w+);base64,(.+)$/);
      const ext = match ? match[1].toLowerCase() : 'png';
      const data = match ? match[2] : base64;

      const buffer = Buffer.from(data, 'base64');
      const filename = body.filename
        ? `${body.filename}.${ext}`
        : `${moment().format('YYYYMMDDHHmmss')}.${ext}`;
      const filePath = join(imageDir, filename);
      writeFileSync(filePath, new Uint8Array(buffer));

      const url = `${process.env.serverurl}/apifile/image/${dateDir}/${filename}`;
      return { response: { url, path: filePath, filename }, code: 0, msg: '成功' };
    } catch (err) {
      return { response: err.toString(), code: -1, msg: '失败' };
    }
  }
}
