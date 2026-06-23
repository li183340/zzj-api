import { Module } from '@nestjs/common';
import { TerminalService } from './terminal.service';
import { TerminalController } from './terminal.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Terminal } from 'src/api/terminal/entities/terminal.entity';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { JwtauthModule } from 'src/yunwei/jwtauth/jwtauth.module';
import { Terminal_config } from './entities/terminal_config.entity';
import { Terminal_Page_Menu } from './entities/terminal_pageMenu.entity';
import { Terminal_banner } from './entities/terminal_banner.entity';
import { Device } from '../device/entities/device.entity';
import { Terminal_log } from 'src/api/terminal/entities/terminal_log.entity';
import { Terminal_close } from './entities/terminal_close.entity';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports:[TypeOrmModule.forFeature([Terminal,Terminal_config,Terminal_Page_Menu,Terminal_banner,Device,Terminal_log,Terminal_close], 'zzj'),MyRedisModule,JwtauthModule,ScheduleModule],
  controllers: [TerminalController],
  providers: [TerminalService],
})
export class TerminalModule {}
