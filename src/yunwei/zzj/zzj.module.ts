import { Module } from '@nestjs/common';
import { VersionModule } from './version/version.module';
import { TerminalModule } from './terminal/terminal.module';
import { ConfigModule } from './config/config.module';
import { DeviceModule } from './device/device.module';

@Module({
  imports: [VersionModule,TerminalModule, ConfigModule, DeviceModule]
})
export class ZzjModule {}
