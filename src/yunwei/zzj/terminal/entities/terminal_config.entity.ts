import {Entity,PrimaryGeneratedColumn,Column,Index} from 'typeorm'

@Entity()
@Index(['terminalId'])
export class Terminal_config{
    @PrimaryGeneratedColumn()
    id:string
    @Column()
    terminalId:number
    @Column()
    code:string
    @Column()
    name:string
    @Column({type:'text'})
    value:string
    @Column()
    sort:number
}