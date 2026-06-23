import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BodyPart } from './body-part.entity';
import { Dept } from '../../deptclass/entities/dept.entity';

@Entity()
export class BodyPartDept {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  bodyPartId: number;

  @Column()
  deptId: number;

  @Column({ default: 0 })
  sort: number;

  @ManyToOne(() => BodyPart, (bp) => bp.depts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bodyPartId' })
  bodyPart: BodyPart;

  @ManyToOne(() => Dept, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'deptId' })
  dept: Dept;
}
