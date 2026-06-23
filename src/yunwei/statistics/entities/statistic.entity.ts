import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm'

@Entity()
@Index(['create_time','terminalId'])
export class Statistic {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    name: string
    @Column()
    terminalId: number
    @Column()
    create_time: string
}
