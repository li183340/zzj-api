import { Module } from '@nestjs/common';
import { TerminalService } from './terminal.service';
import { TerminalController } from './terminal.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Terminal } from './entities/terminal.entity';
import { Version } from 'src/yunwei/zzj/version/entities/version.entity';
import { MyRedisModule } from 'src/yunwei/redis/redis.module';
import { Config } from 'src/yunwei/zzj/config/entities/config.entity';
import { Terminal_config } from 'src/yunwei/zzj/terminal/entities/terminal_config.entity';
import { Config_Page_Menu } from 'src/yunwei/zzj/config/entities/conifg-page-menu';
import { Terminal_Page_Menu } from 'src/yunwei/zzj/terminal/entities/terminal_pageMenu.entity';
import { Banner } from 'src/yunwei/zzj/config/entities/banner.entity';
import {Terminal_banner} from "src/yunwei/zzj/terminal/entities/terminal_banner.entity"
import { Terminal_log } from './entities/terminal_log.entity';
import { Device } from 'src/yunwei/zzj/device/entities/device.entity';
import { Terminal_close } from 'src/yunwei/zzj/terminal/entities/terminal_close.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Terminal,Version,Config,Terminal_config,Config_Page_Menu,Terminal_Page_Menu,Banner,Terminal_banner,Terminal_log,Device,Terminal_close], 'zzj'),MyRedisModule],
  controllers: [TerminalController],
  providers: [TerminalService],
})
export class TerminalModule {}
