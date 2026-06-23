import { IsNotEmpty } from "class-validator"

export class CreateDeviceDto {
    @IsNotEmpty()
    name: string
    @IsNotEmpty()
    value: string
    @IsNotEmpty()
    portcom: string
    @IsNotEmpty()
    baud: string
    @IsNotEmpty()
    identify:string
    @IsNotEmpty()
    model:string
}
