import { IsNotEmpty } from "class-validator"

export class CreateDoctorDto {
    @IsNotEmpty()
    doctorName:string
    @IsNotEmpty()
    doctorCode:string
    @IsNotEmpty()
    deptName:string
    @IsNotEmpty()
    deptCode:string
    @IsNotEmpty()
    sort:number
    title:string
    photoUrl:string
    goodAt:string
    description:string
}
