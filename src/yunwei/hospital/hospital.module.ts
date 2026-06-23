import { Module } from '@nestjs/common';
import { HosdesModule } from './hosdes/hosdes.module';
import { DoctorsModule } from './doctors/doctors.module';
import { DeptclassModule } from './deptclass/deptclass.module';
import { MessageModule } from './message/message.module';
import { QuestionModule } from './question/question.module';
import { OrderModule } from './order/order.module';
import { CampusModule } from './campus/campus.module';
import { ImgandtextModule } from './imgandtext/imgandtext.module';
import { GuidanceModule } from './guidance/guidance.module';
import { CityModule } from './city/city.module';
@Module({
  imports:[ 
    HosdesModule,
    DoctorsModule,
    DeptclassModule,
    MessageModule,
    QuestionModule,
    OrderModule,
    CampusModule,
    ImgandtextModule,
    GuidanceModule,
    CityModule
  ],
})
export class HospitalModule {}