import { IsNotEmpty } from 'class-validator';

export class CreateMenuDto {
    @IsNotEmpty()
    meta: JSON;

    @IsNotEmpty()
    level:number

    @IsNotEmpty()
    type:string

    @IsNotEmpty()
    sort:number

    path: string;
  
    name: string;
  
    component: string;
  
    parent: number | null;
}
