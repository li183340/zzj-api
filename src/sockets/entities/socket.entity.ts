import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
@Index(['No'])
export class SocketEntity {
  @PrimaryGeneratedColumn()
  id: number
  @Column()
  recipientId: string
  @Column()
  No: string
  @Column()
  name: string
  @Column()
  type: string
}
