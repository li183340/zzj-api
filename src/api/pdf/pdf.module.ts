import { Module } from '@nestjs/common';
import { PdfService } from './pdf.service';
import { PdfController } from './pdf.controller';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';

@Module({
  imports:[MyRedisModule],
  controllers: [PdfController],
  providers: [PdfService],
})
export class PdfModule {}
