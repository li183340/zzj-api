import * as moment from "moment";
import { Entity,Column,PrimaryGeneratedColumn,CreateDateColumn } from "typeorm";

@Entity()
export class Version {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    versions:string
    @Column()
    description:string
    @Column()
    filename:string
    @CreateDateColumn({transformer: {
        to: (create_time) => create_time,
        from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
    }})
    create_time:Date
    @Column()
    status:number //0正常，1删除
}
