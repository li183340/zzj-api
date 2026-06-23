import {Entity,PrimaryGeneratedColumn,Column} from 'typeorm'

@Entity()
export class Campus {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    hosp_id:string
    @Column({nullable:true})
    hosp_name:string
    @Column({nullable:true})
    hosp_address:string
    @Column({nullable:true})
    hosp_tel:string
    @Column({nullable:true})
    img:string
    @Column()
    status:boolean
}
