import * as moment from "moment";
import { Entity, PrimaryGeneratedColumn, Column, Index, CreateDateColumn } from "typeorm";

@Entity()
@Index(['outTradeNo', 'patientName', 'create_time','terminalNo'])
export class HosGuahao {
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
    @Column({ length: 20 })
    ghDate: string
    @Column({ nullable: true, length: 20 })
    ghTime: string
    @Column({ length: 50 })
    Fee: string //总金额
    @Column({ nullable: true, length: 50 })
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
    @Column({ type: 'text', nullable: true })
    hisThRequest: string
    @Column({ type: 'text', nullable: true })
    hisThResponse: string
    @Column({ nullable: true, length: 100 })
    @Index()
    outTradeNo: string
    @Column()
    status: number   //0成功 1退号 4生成支付失败  5支付成功his失败 6支付中 7超时未支付关单 8锁号成功 9锁号错误 10创建订单
    @Column({ length: 50 })
    terminalNo: string
    @Column({ length: 30 })
    @Index()
    create_time: string
    @Column({ nullable: true, length: 30 })
    pay_time: string


}
