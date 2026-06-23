import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm'
import { Terminal } from 'src/api/terminal/entities/terminal.entity'

@Entity()
export class Terminal_close{
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    type:string //0每天 1周
    @Column({nullable:true})
    day:string
    @Column({nullable:true})
    sun:string
    @Column({nullable:true})
    mon:string
    @Column({nullable:true})
    tue:string
    @Column({nullable:true})
    web:string
    @Column({nullable:true})
    thu:string
    @Column({nullable:true})
    fri:string
    @Column({nullable:true})
    sta:string
    @Column()
    terminalId: number;

}