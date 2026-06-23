import { IsNotEmpty } from "class-validator";

export class CreateVersionDto {
    @IsNotEmpty()
    versions: string
    @IsNotEmpty()
    description: string
    @IsNotEmpty()
    filename: string
}
