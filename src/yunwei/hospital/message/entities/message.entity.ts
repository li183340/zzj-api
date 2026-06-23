import { Entity,Column,PrimaryGeneratedColumn,Index } from "typeorm";

@Entity()
@Index(['route','status'])
export class Message {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    route:string
    @Column({nullable:true})
    text:string
    @Column()
    status:boolean
}
