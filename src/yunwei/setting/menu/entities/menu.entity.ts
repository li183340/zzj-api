import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  TreeChildren,
  TreeParent,
} from 'typeorm';

@Index(['id', 'path', 'level'])
@Entity()
export class Menu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: string //0 节点菜单， 1 路由菜单

  @Column()
  level: number //0 超级管理，1 普通管理，2 商户，3 客服


  @Column({ nullable: true })
  path: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  component: string;

  @Column({type:'json'})
  meta:JSON

  @TreeChildren()
  children: Menu[];

  @TreeParent()
  parent: Menu;
  
  @Column()
  sort: number

  @Column()
  create_time: string
}

