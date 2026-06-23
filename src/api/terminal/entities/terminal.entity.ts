import * as moment from "moment";
import { Device } from "src/yunwei/zzj/device/entities/device.entity";
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index, ManyToMany, JoinTable } from "typeorm";

@Entity()
@Index(['version'])
export class Terminal {
    @PrimaryGeneratedColumn()
    id: number
    @Column({ nullable: true })
    version: string
    @Column({ nullable: true })
    address: string
    @Column()
    IP: string
    @Column()
    MAC: string
    @Column({ nullable: true })
    NO:string
    @CreateDateColumn({
        transformer: {
            to: (create_time) => create_time,
            from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
        }
    })
    create_time: Date
    
    @ManyToMany(() => Device)
    @JoinTable()
    devices: Device[];

}
