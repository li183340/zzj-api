import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'
import { Question } from './question.entity'

@Entity()
export class QuestionOption {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    option: string
    @ManyToOne(() => Question, question => question.id)
    question: Question

}