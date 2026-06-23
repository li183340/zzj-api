import {Entity,PrimaryGeneratedColumn,Column,Index} from 'typeorm'

@Entity({ schema: "mysqlDataSource" })
@Index(['out_trade_no'])
export class Wechat_notify {
    @PrimaryGeneratedColumn()
    id:number
    @Column({nullable:true})
    attach:string
    @Column({nullable:true})
    out_trade_no:string
    @Column({nullable:true})
    transaction_id:string
    @Column({nullable:true})
    trade_type:string
    @Column({nullable:true})
    trade_state:string
    @Column({nullable:true})
    trade_state_desc:string
    @Column({type:'json',nullable:true})
    payer:Object
    @Column({type:'json',nullable:true})
    amount:Object
    @Column({nullable:true})
    success_time:string
}