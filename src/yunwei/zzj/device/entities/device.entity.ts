import { Terminal } from 'src/api/terminal/entities/terminal.entity'
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm'

@Entity()
export class Device {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    name: string
    @Column()
    value: string
    @Column()
    portcom:string
    @Column()
    baud: string
    @Column()
    identify:string
    @Column()
    model:string
    @ManyToMany(() => Terminal, a => a.devices)
    terminals: Terminal[];
}
