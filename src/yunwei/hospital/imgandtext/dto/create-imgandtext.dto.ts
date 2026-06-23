import { IsNotEmpty } from 'class-validator';

export class CreateImgandtextDto {
    @IsNotEmpty()
    title:string
    @IsNotEmpty()
    text:string
}
