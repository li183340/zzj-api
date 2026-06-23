import * as moment from "moment";
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from "typeorm";

@Entity()
@Index(['terminalId','create_time'])
export class Terminal_log {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    terminalId:number
    @Column({type:'longtext'})
    logs:string
    @CreateDateColumn({
        transformer: {
            to: (create_time) => create_time,
            from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
        }
    })
    @Index()
    create_time: Date
}
