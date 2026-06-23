import {Entity,PrimaryGeneratedColumn,Column,Index} from 'typeorm'

@Entity()
@Index(['level'])
export class Level{
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    levelName:string
    @Column()
    level:number
    
}