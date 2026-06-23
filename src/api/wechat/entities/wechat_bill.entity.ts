import {Entity,PrimaryGeneratedColumn,Column,Index} from 'typeorm'

@Entity({ schema: "mysqlDataSource" })
@Index(['id','pay_time','out_trade_no'])
export class Wechat_Bill{
    @PrimaryGeneratedColumn()
    id:number
    @Column({nullable:true})
    pay_time:string
    
    @Column({nullable:true})
    sub_appid:string

    @Column({nullable:true})
    sp_mchid:string

    @Column({nullable:true})
    sub_mchid:string

    @Column({nullable:true})
    device_number:string

    @Column({nullable:true})
    transaction_id:string

    @Column({nullable:true})
    out_trade_no:string

    @Column({nullable:true})
    sub_openid:string

    @Column({nullable:true})
    pay_type:string

    @Column({nullable:true})
    pay_status:string

    @Column({nullable:true})
    pay_source:string
    
    @Column({nullable:true})
    currency_type:string

    @Column({nullable:true})
    total_fee:string

    @Column({nullable:true})
    voucher_amount:string

    @Column({nullable:true})
    transaction_refund_no:string

    @Column({nullable:true})
    out_refund_no:string

    @Column({nullable:true})
    refund_fee:string

    @Column({nullable:true})
    refund_amount_recharge_coupon:string

    @Column({nullable:true})
    refund_type:string

    @Column({nullable:true})
    refund_status:string

    @Column({nullable:true})
    product_name:string

    @Column({nullable:true})
    merchant_packet:string

    @Column({nullable:true})
    service_charge:string

    @Column({nullable:true})
    rate:string

    @Column({nullable:true})
    order_amount:string

    @Column({nullable:true})
    request_refund_amount:string

    @Column({nullable:true})
    rate_remarks:string
}