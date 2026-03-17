import { join } from "path";
import { Plans } from "src/plans/entity/plans.entity";
import { User  } from "src/users/entity/users.intity";
import { Column, Entity, JoinColumn, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity("usages_records")
export class Usage {
    // Define your subscription entity properties here
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    userId : string;

    @Column()
    action : string;

    @Column('int')
    usedUnits : number;

    @Column({ type: "date" })
    createdAt  : Date;
    

   
}