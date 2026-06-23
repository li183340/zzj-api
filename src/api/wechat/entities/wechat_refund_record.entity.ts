import {Entity,PrimaryGeneratedColumn,Column,Index} from 'typeorm'

@Entity({ schema: "mysqlDataSource" })
@Index(['outTradeNo'])
export class Wechat_refund_record {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    operator:string
    @Column({nullable:true})
    patientId:string
    @Column({nullable:true})
    patientName:string
    @Column()
    outTradeNo:string
    @Column()
    outRefundNo:string
    @Column()
    reason:string
    @Column()
    refundAmount:string 
    @Column()
    totalAmount:string
    @Column()
    status:number //0成功 1失败 2已申请
    @Column()
    create_time:string
}