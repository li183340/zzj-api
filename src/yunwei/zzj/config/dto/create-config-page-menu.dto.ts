import { IsNotEmpty } from "class-validator";

export class CreateConfigPageMenuDto {
    @IsNotEmpty()
    type: string
    @IsNotEmpty()
    typeName: string
    @IsNotEmpty()
    level: number //级别，1，2，3
    @IsNotEmpty()
    text: string
    path: string
    @IsNotEmpty()
    sort: number
    bgImg: string
    bgColor: string
    enText: string
    disabledTime: string
    icon: string
    disabled: boolean
    steps: string[]
    business: string[]
    isLogin: boolean
    device:string
    isSignup:boolean
    parent:number | null;
}
