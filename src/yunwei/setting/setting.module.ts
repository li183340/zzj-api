import { Module } from "@nestjs/common";
import { MenuModule } from "./menu/menu.module";
import { AuthModule } from "./auth/auth.module";
import { UserModule } from "./user/user.module";
@Module({
    imports:[MenuModule,AuthModule,UserModule],
})
export class SettingModule {}