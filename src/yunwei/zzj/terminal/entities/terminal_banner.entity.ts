import * as moment from 'moment';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Index
} from 'typeorm';

@Entity()
@Index(['terminalId'])
export class Terminal_banner {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    terminalId:number
    @Column()
    type:string //1图片，2视频
    @Column()
    url:string //文件路径
    @Column()
    time:number  //轮播时长，视频时长，单位秒
    @Column()
    sort:number
    @Column()
    disabled:boolean
    @CreateDateColumn({
        transformer: {
          to: (create_time) => create_time,
          from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
        }
      })
    create_time: Date
}
