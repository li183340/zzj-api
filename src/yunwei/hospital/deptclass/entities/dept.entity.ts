import {
  Column,
  Entity,
  PrimaryGeneratedColumn
} from 'typeorm';

@Entity()
export class Dept {
  @PrimaryGeneratedColumn()
  id: number
  @Column({ nullable: true })
  deptName: string
  @Column({ nullable: true })
  deptCode: string
  @Column({ nullable: true })
  deptAddress: string
  @Column({nullable:true,type:'text'})
  introduction:string
  @Column({ nullable: true })
  classId: number
  @Column({ nullable: true })
  campusId: number
  @Column({nullable:true})
  icon:string
  @Column()
  status: boolean
  @Column()
  sort: number
}