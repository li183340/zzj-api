import { IsNotEmpty } from 'class-validator';

export class CreateDeptclassDto {
    @IsNotEmpty()
    className:string
    status:boolean
    sort:number

    
    campusId:number

    parent:number
}
