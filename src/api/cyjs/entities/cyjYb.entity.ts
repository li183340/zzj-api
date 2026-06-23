import * as moment from 'moment'
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm'

@Entity()
@Index(["cyjsId", 'create_time'])
export class HosCyjsYb {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    @Index()
    cyjsId: number
    @Column({ nullable: true, type: 'longtext' })
    patinfo: string

    @Column({ nullable: true, type: 'longtext' })
    request1101: string
    @Column({ nullable: true, type: 'longtext' })
    response1101: string
    
    @Column({ nullable: true, type: 'longtext' })
    request2402: string
    @Column({ nullable: true, type: 'longtext' })
    response2402: string

    @Column({ nullable: true, type: 'longtext' })
    request2301: string
    @Column({ nullable: true, type: 'longtext' })
    response2301: string

    @Column({ nullable: true, type: 'longtext' })
    request2303A: string
    @Column({ nullable: true, type: 'longtext' })
    response2303A: string

    @Column({ nullable: true, type: 'longtext' })
    request2304A: string
    @Column({ nullable: true, type: 'longtext' })
    response2304A: string

    @Column({ nullable: true, type: 'longtext' })
    request2601: string
    @Column({ nullable: true, type: 'longtext' })
    response2601: string

    @CreateDateColumn({
        transformer: {
            to: (create_time) => create_time,
            from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
        }
    })
    create_time: Date
}