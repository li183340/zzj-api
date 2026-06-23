import * as moment from 'moment'
import { Entity, PrimaryGeneratedColumn, Column, Index, CreateDateColumn } from 'typeorm'

@Entity()
@Index(['outTradeNo', 'patientName', 'create_time','terminalNo'])
export class HosMzjf {
    @PrimaryGeneratedColumn()
    id: number
    @Column({ length: 100 })
    patientName: string
    @Column({ length: 100 })
    patientId: string
    @Column({ nullable: true, length: 50 })
    deptCode: string
    @Column({ nullable: true, length: 100 })
    deptName: string
    @Column({ nullable: true, length: 200 })
    deptAddress: string
    @Column({ nullable: true, length: 50 })
    doctorCode: string
    @Column({ nullable: true, length: 100 })
    doctorName: string
    @Column({ nullable: true, length: 50 })
    visitId: string
    @Column({ type: 'text', nullable: true })
    no_list: string
    @Column({ length: 50 })
    Fee: string
    @Column({ nullable: true,length: 50})
    YBFee: string //医保支付金额
    @Column({ length: 10 })
    type: string //1现金，2医保，3医保+现金
    @Column({ length: 20 })
    typeName: string //现金,医保,医保+现金
    @Column({ type: 'text', nullable: true })
    hisYjsRequest: string
    @Column({ type: 'text', nullable: true })
    hisYjsResponse: string
    @Column({ type: 'text', nullable: true })
    hisJsRequest: string
    @Column({ type: 'text', nullable: true })
    hisJsResponse: string
    @Column({ type: 'text', nullable: true })
    hisYBYjsRequest: string
    @Column({ type: 'text', nullable: true })
    hisYBYjsResponse: string
    @Column({ type: 'text', nullable: true })
    hisYBJsRequest: string
    @Column({ type: 'text', nullable: true })
    hisYBJsResponse: string
    @Column({ nullable: true, length: 100 })
    @Index()
    outTradeNo: string
    @Column()
    status: number
    @Column({ length: 50 })
    terminalNo: string
    @Column({ length: 30 })
    @Index()
    create_time: string
    @Column({ nullable: true, length: 30 })
    pay_time: string

}
