import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('plans')
export class Plans {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column('int')
    monthlyQuota: number;

    @Column('decimal', { precision: 10, scale: 2 })
    extraChargePerUnit: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}