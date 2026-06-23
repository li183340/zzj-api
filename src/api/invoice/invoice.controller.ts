import { Controller, HttpCode, Post, UseInterceptors } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { apiReqJson } from 'src/util/api.decrypto';
import { apiInterceptor } from 'src/util/api.interceptor';

@Controller('invoice')
@UseInterceptors(apiInterceptor)
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) { }

  @Post('find')
  @HttpCode(200)
  async find(@apiReqJson() reqJson) {
    return await this.invoiceService.find(reqJson);
  }

  @Post('down')
  @HttpCode(200)
  async down(@apiReqJson() reqJson) {
    return await this.invoiceService.down(reqJson);
  }
}
