import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  TreeChildren,
  TreeParent,
} from 'typeorm';

@Entity()
export class Deptclass {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    className:string
    @Column()
    sort:number
    @Column({nullable:true})
    campusId:number
    @Column()
    status:boolean
    @TreeChildren()
    children: Deptclass[];
    @TreeParent()
    parent: Deptclass;
}
