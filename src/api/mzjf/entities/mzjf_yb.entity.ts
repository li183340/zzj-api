import * as moment from 'moment'
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm'

@Entity()
@Index(["mzjfId", 'create_time'])
export class HosMzjfYb {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    @Index()
    mzjfId: number
    @Column({ nullable: true, type: 'longtext' })
    patinfo: string

    @Column({ nullable: true, type: 'longtext' })
    request1101: string
    @Column({ nullable: true, type: 'longtext' })
    response1101: string

    @Column({ nullable: true, type: 'longtext' })
    request2201: string
    @Column({ nullable: true, type: 'longtext' })
    response2201: string

    @Column({ nullable: true, type: 'longtext' })
    request2202: string
    @Column({ nullable: true, type: 'longtext' })
    response2202: string

    @Column({ nullable: true, type: 'longtext' })
    request2203A: string
    @Column({ nullable: true, type: 'longtext' })
    response2203A: string

    @Column({ nullable: true, type: 'longtext' })
    request2204: string
    @Column({ nullable: true, type: 'longtext' })
    response2204: string

    @Column({ nullable: true, type: 'longtext' })
    request2205: string
    @Column({ nullable: true, type: 'longtext' })
    response2205: string

    @Column({ nullable: true, type: 'longtext' })
    request2206A: string
    @Column({ nullable: true, type: 'longtext' })
    response2206A: string

    @Column({ nullable: true, type: 'longtext' })
    request2207A: string
    @Column({ nullable: true, type: 'longtext' })
    response2207A: string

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