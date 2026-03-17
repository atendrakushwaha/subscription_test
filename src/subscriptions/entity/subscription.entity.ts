import { join } from "path";
import { Plans } from "src/plans/entity/plans.entity";
import { User  } from "src/users/entity/users.intity";
import { Column, Entity, JoinColumn, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity("subscriptions")
export class Subscription {
    // Define your subscription entity properties here
    @PrimaryGeneratedColumn("uuid")
    id: string;

    // Add other properties as needed
    @ManyToMany(()=>User)
    @JoinColumn({ name: "userId" })
    user : User;

    @Column()
    userId : string;


    @ManyToMany(()=>Plans)
    @JoinColumn({ name: "planId" })
     plan : Plans;
    @Column()
    planId : string;

    @Column({ type: "date" })
    startDate : Date;

    @Column({ type: "boolean", default: true })
    isActive : boolean;

}