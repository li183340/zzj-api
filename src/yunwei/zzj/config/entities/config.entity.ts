import {Entity,PrimaryGeneratedColumn,Column,Index} from 'typeorm'

@Entity()
export class Config {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    code:string
    @Column()
    name:string
    @Column({type:'text'})
    value:string
    @Column()
    sort:number
}
