import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BodyPartDept } from './body-part-dept.entity';

@Entity()
export class BodyPart {
  @PrimaryGeneratedColumn()
  id: number;

  /** 院区ID，null 表示通用（所有院区） */
  @Column({ type: 'int', nullable: true })
  campusId: number | null;

  /** 部位标识，前端人体图点击区域与之对应，如 head, neck, chest */
  @Column({ length: 32 })
  partKey: string;

  @Column({ length: 64 })
  partName: string;

  /** 适用性别：male-男 female-女 common-通用 */
  @Column({ length: 16, default: 'common' })
  gender: string;

  @Column({ default: 0 })
  sort: number;

  @Column({ default: true })
  status: boolean;

  @OneToMany(() => BodyPartDept, (bpDept) => bpDept.bodyPart)
  depts: BodyPartDept[];
}
