import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BodyPart } from './entities/body-part.entity';
import { BodyPartDept } from './entities/body-part-dept.entity';
import { Dept } from '../deptclass/entities/dept.entity';
import { GuidanceController } from './guidance.controller';
import { GuidanceService } from './guidance.service';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([BodyPart, BodyPartDept, Dept], 'zzj'),
    MyRedisModule,JwtauthModule
  ],
  controllers: [GuidanceController],
  providers: [GuidanceService],
  exports: [GuidanceService],
})
export class GuidanceModule {}
