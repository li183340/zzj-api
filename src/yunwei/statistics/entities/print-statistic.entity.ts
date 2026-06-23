import { Entity, PrimaryGeneratedColumn, Column, Index, CreateDateColumn } from 'typeorm'

@Entity()
@Index(['terminalId', 'create_time'])
export class PrintStatistic {
    @PrimaryGeneratedColumn()
    id: number
    @Column({type:'text'}) // 根据URL最大长度设置
    name: string;
    @Column({ type: 'char', length: 64,nullable:true })
    @Index()
    contentHash: string; // 使用 SHA256
    @Column()
    type: string //1报告 2发票 3其他
    @Column()
    typeName: string //报告 发票 其他
    @Column()
    terminalId: number
    @Column()
    create_time: string
}
