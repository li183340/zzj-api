import { Entity, Column, Index, PrimaryGeneratedColumn, TreeChildren, TreeParent } from "typeorm";

@Entity()
@Index(['type', 'terminalId'])
export class Terminal_Page_Menu {
    @PrimaryGeneratedColumn()
    id: number
    @Column()
    terminalId: number
    @Column()
    type: string
    @Column()
    typeName: string
    @Column()
    level: number //级别，1，2，3
    @Column({ nullable: true })
    icon: string
    @Column({ nullable: true })
    bgImg: string
    @Column({ nullable: true })
    bgColor: string
    @Column()
    text: string
    @Column({ nullable: true })
    enText: string
    @Column({ nullable: true })
    path: string
    @Column({ nullable: true, type: 'json' })
    business: string[]
    @Column({ nullable: true, type: 'json' })
    steps: string[]
    @Column()
    sort: number
    @Column()
    disabled: boolean
    @Column({ nullable: true })
    disabledTime: string
    @Column({ nullable: true })
    isLogin: boolean
    @Column({ nullable: true })
    device: string
    @Column({ nullable: true })
    isSignup: boolean;
    @TreeChildren()
    children: Terminal_Page_Menu[];
    @TreeParent()
    parent: Terminal_Page_Menu;

}