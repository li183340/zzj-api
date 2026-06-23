import { IsNotEmpty } from "class-validator";


export class CreateConfigDto {
    @IsNotEmpty()
    code: string
    @IsNotEmpty()
    name: string
    @IsNotEmpty()
    value: string
    @IsNotEmpty()
    sort:number
}
