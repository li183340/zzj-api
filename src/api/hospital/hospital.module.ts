import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Campus } from 'src/yunwei/hospital/campus/entities/campus.entity';
import { Dept } from 'src/yunwei/hospital/deptclass/entities/dept.entity';
import { Deptclass } from 'src/yunwei/hospital/deptclass/entities/deptclass.entity';
import { BodyPart } from 'src/yunwei/hospital/guidance/entities/body-part.entity';
import { BodyPartDept } from 'src/yunwei/hospital/guidance/entities/body-part-dept.entity';
import { HospitalController } from './hospital.controller';
import { HospitalService } from './hospital.service';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { Hosdes } from 'src/yunwei/hospital/hosdes/entities/hosdes.entity';
import { Terminal_Page_Menu } from 'src/yunwei/zzj/terminal/entities/terminal_pageMenu.entity';
import { Doctor } from 'src/yunwei/hospital/doctors/entities/doctor.entity';
import { Terminal_banner } from 'src/yunwei/zzj/terminal/entities/terminal_banner.entity';
import { ImgAndText } from 'src/yunwei/hospital/imgandtext/entities/imgandtext.entity';
import { Message } from 'src/yunwei/hospital/message/entities/message.entity';
import { City } from 'src/yunwei/hospital/city/entities/city.entity';
import { Terminal_config } from 'src/yunwei/zzj/terminal/entities/terminal_config.entity';
import { PrintStatistic } from 'src/yunwei/statistics/entities/print-statistic.entity';
import { Statistic } from 'src/yunwei/statistics/entities/statistic.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature(
      [Campus,
        Dept,
        Deptclass,
        BodyPart,
        BodyPartDept,
        Hosdes,
        Terminal_Page_Menu,
        Doctor,
        Terminal_banner,
        Hosdes,
        ImgAndText,
        Message,
        City,
        Terminal_config,
        PrintStatistic,
        Statistic],
      'zzj',
    ),
    MyRedisModule
  ],
  controllers: [HospitalController],
  providers: [HospitalService],
})
export class HospitalModule { }
