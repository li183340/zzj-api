import * as moment from 'moment';
import { Entity, Column,PrimaryColumn} from 'typeorm'

@Entity({name:"SELF_HELP_ELECTRONIC"})
export class SELF_HELP_ELECTRONIC {
    @Column({ type: 'char' })
    SICK_ID: string;

    @Column({ type: 'varchar2' })
    RESIDENCE_NO: string;

    @Column({ type: 'date'})
    SETTLE_DATE: Date;

    @Column({ type: 'varchar2' })
    COST: number;

    @Column({ type: 'char'})
    SETTLE_MODE: string;

    @Column({ type: 'varchar2' })
    IC_CARD_ID: string;

    @Column({ type: 'varchar2'})
    NAME: string;

    @Column({ type: 'date'})
    BIRTHDATE: Date;

    @Column({ type: 'varchar2' })
    ID_CARD_NO: string;

    @Column({ type: 'varchar2' })
    SETTLE_NO: string;

    @Column({ type: 'varchar2' })
    BILLQRCODE: string;

    @Column({ type: 'varchar2' })
    PICTUREURL: string;

    @Column({ type: 'varchar2',nullable:true })
    PICTURENETURL: string;

    @PrimaryColumn({ type: 'varchar2' })
    BS_BILLNO: string;

    @Column({ type: 'varchar2' })
    BS_BILLBATCHCODE: string;

    @Column({ type: 'varchar2' })
    BS_RANDOM: string;

}