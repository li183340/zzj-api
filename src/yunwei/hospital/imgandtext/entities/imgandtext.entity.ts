import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class ImgAndText {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    title:string
    @Column({type:'longtext'})
    text:string
    @Column()
    create_time: string
}
