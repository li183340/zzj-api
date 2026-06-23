import { IsNotEmpty } from 'class-validator';
import { Menu } from 'src/yunwei/setting/menu/entities/menu.entity';

export class CreateAuthDto {
    @IsNotEmpty()
    name:string
    @IsNotEmpty()
    level:number
    @IsNotEmpty()
    authMenu:Array<Menu>
    
}
