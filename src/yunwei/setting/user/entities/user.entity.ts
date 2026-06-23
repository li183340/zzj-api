import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    userName:string
    @Column()
    password:string
    @Column()
    nickName:string
    @Column()
    department:string
    @Column()
    phone:string
    @Column()
    roleId:number //角色id
    @Column({nullable:true})
    avatar:string
    @Column()
    sex:string
    @Column()
    level:number
    @Column({nullable:true})
    openid:string
}
