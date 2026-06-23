import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { QuestionOption } from './questionOption.entity';

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number
  @Column()
  serial: number //序号
  @Column()
  type: number //选择或问答
  @Column({ nullable: true })
  Multiple: number //是否多选
  @Column({ type: 'text' })
  problem: string
  @Column()
  disuse: boolean
  @OneToMany(() => QuestionOption, option => option.question)
  option: QuestionOption[];

}
