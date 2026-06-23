import { Controller, HttpCode, Post, UseInterceptors } from '@nestjs/common';
import { PdfService } from './pdf.service';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';

@Controller('pdf')
@UseInterceptors(apiInterceptor)
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  @Post('create')
  @HttpCode(200)
  async create(@apiReqJson() reqJson) {
    return await this.pdfService.create(reqJson);
  }

  @Post('base64-to-image')
  @HttpCode(200)
  async base64ToImage(@apiReqJson() reqJson) {
    return await this.pdfService.base64ToImage(reqJson);
  }
}
