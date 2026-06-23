import * as moment from 'moment'
import { Index, Column, Entity, CreateDateColumn, PrimaryGeneratedColumn } from 'typeorm'


@Entity()
@Index(['deptCode', 'doctorName'])
export class Doctor {

    @PrimaryGeneratedColumn()
    id: number
    @Column()
    doctorName: string
    @Column()
    doctorCode: string
    @Column()
    deptName: string
    @Column()
    deptCode: string
    @Column({ nullable: true })
    title: string
    @Column({ nullable: true })
    photoUrl: string
    @Column({ type: 'text', nullable: true })
    goodAt: string
    @Column({ type: 'text', nullable: true })
    description: string
    @Column()
    sort: number
    @CreateDateColumn({
        transformer: {
            to: (create_time) => create_time,
            from: (create_time) => moment(create_time).format('YYYY-MM-DD HH:mm:ss'),
        }
    })
    create_time: Date
}
