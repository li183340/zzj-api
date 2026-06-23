import { Module } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { InvoiceController } from './invoice.controller';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SELF_HELP_ELECTRONIC } from './enities/invoice.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
    name: 'oraclepacs2',
    type: 'oracle',
    username: 'fyzzj',
    password: 'fyzzj',
    host: "172.16.7.22",
    port: 1521,
    database: "xwzyy",
    sid: "xwzyy",
    thickMode: true,
    synchronize: false,
    retryAttempts: 3,
    entities: [SELF_HELP_ELECTRONIC]
  }),
  TypeOrmModule.forFeature([SELF_HELP_ELECTRONIC], 'oraclepacs2'),
    MyRedisModule],
  controllers: [InvoiceController],
  providers: [InvoiceService],
})
export class InvoiceModule { }
