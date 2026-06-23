import { IsNotEmpty } from "class-validator";

export class CreateTerminalPageMenuDto {
    @IsNotEmpty()
    terminalId: number
    @IsNotEmpty()
    type: string
    @IsNotEmpty()
    typeName: string
    @IsNotEmpty()
    level: number //级别，1，2，3
    @IsNotEmpty()
    text: string
    @IsNotEmpty()
    path: string
    @IsNotEmpty()
    sort: number
    @IsNotEmpty()
    disabled: boolean
    bgImg: string
    bgColor: string
    enText: string
    disabledTime: string
    icon: string
    steps: string[]
    business: string[]
    @IsNotEmpty()
    isLogin: boolean
    device:string
    isSignup:boolean
}
