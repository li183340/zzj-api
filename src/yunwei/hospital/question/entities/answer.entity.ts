import {Entity,PrimaryGeneratedColumn,Column} from 'typeorm'

@Entity()
export class Answer{
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    questionId:number
    @Column({nullable:true,type:'json'})
    optionId:number[]
    @Column({nullable:true,type:"text"})
    replied:string
    @Column()
    patient_name:string
    @Column()
    patient_id:string
}