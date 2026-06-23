import {Entity,PrimaryGeneratedColumn,Column} from 'typeorm'    

@Entity()
export class City {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    code:string
    @Column({nullable:true})
    parent_code:string
    @Column()
    name:string
    @Column()
    pinyin:string
    @Column()
    zip_code:string
    @Column()
    type:number
    @Column()
    first_letter:string
}
