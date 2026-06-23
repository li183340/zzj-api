import { Menu } from 'src/yunwei/setting/menu/entities/menu.entity';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Auth {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    name:string
    @Column()
    level:number
    @Column({type:'json'})
    authMenu:Array<Menu>
}
