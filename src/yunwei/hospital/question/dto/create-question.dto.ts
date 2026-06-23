import { IsNotEmpty } from "class-validator";

export interface Options{
    id:number
    problemId:number
    option:string
    
}

export class CreateQuestionDto {
    @IsNotEmpty()
    serial:number //序号
    @IsNotEmpty()
    type:number //选择或问答
    @IsNotEmpty()
    problem:string

}
