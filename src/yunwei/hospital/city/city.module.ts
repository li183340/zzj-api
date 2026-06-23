import { Module } from '@nestjs/common';
import { CityService } from './city.service';
import { CityController } from './city.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { City } from './entities/city.entity';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
@Module({
  imports: [TypeOrmModule.forFeature([City], 'zzj'),MyRedisModule,JwtauthModule],
  controllers: [CityController],
  providers: [CityService],
})
export class CityModule {}
