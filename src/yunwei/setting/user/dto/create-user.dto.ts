import { IsNotEmpty } from 'class-validator';

export class CreateUserDto{
    @IsNotEmpty()
    userName:string
    @IsNotEmpty()
    password:string
    @IsNotEmpty()
    nickName:string
    @IsNotEmpty()
    department:string
    @IsNotEmpty()
    phone:string
    @IsNotEmpty()
    roleId:number
    @IsNotEmpty()
    sex:string
}