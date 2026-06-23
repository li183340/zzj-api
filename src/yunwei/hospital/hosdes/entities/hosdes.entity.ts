import * as moment from 'moment';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Hosdes {
  @PrimaryGeneratedColumn()
  id: number
  @Column({ type: 'longtext' })
  introduction: string
  @CreateDateColumn({
    transformer: {
      to: (create_time) => create_time,
      from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
    }
  })
  create_time: Date
}
