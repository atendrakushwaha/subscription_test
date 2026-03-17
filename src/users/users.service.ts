import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-users.dto';
import { AppService } from 'src/app.service';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entity/users.intity';
import { Repository } from 'typeorm';
import { Subscription } from 'src/subscriptions/entity/subscription.entity';
import { UsagesService } from 'src/usages/usages.service';

@Injectable()
export class UsersService {

    constructor(@InjectRepository(User) 
    private userRepo : Repository<User>,
    private subscriptionRepository : Repository<Subscription>,
    private usagesService : UsagesService
) {}

    async asyncCreate(createUserDto: CreateUserDto) {
        // Logic to create a user
        const user = this.userRepo.create(createUserDto);
        return await this.userRepo.save(user);
    }

    async findAll() {
        // Logic to find all users
        return this.userRepo.find();
    }

    async findOne(id: string) {
        // Logic to find a user by id
        return this.userRepo.findOneBy({ id });
    }


    async getCurrentUsage(userId: string) {
        // Logic to get current usage for a user
        const subscription = await this.subscriptionRepository.findOne({
            where: { id: userId , isActive: true  },
            relations: ['plan'],

        });

        if (!subscription) {
            throw new Error('Active subscription not found for user');
        }
        const totalUsage = await this.usagesService.getMonthlyUsage(userId);
        const quota = subscription.plan.monthlyQuota;
        return { 
            totalUsage, 
            remainingQuota: Math.max(quota - totalUsage, 0),
            plan : subscription.plan
        };
    }

    async getSubscriptionSummary(userId: string) {
        // Logic to get subscription summary for a user
        const subscription = await this.subscriptionRepository.findOne({
            where: { id: userId , isActive: true  },
            relations: ['plan'],

        });

        if (!subscription) {
            throw new Error('Active subscription not found for user');
        }
        const totalUsage = await this.usagesService.getMonthlyUsage(userId);
        const quota = subscription.plan.monthlyQuota;
        const extraPerUnit = subscription.plan.extraChargePerUnit;

        let extraCharges = 0;
        let extraUnits = 0;

        if (totalUsage > quota) {
            extraUnits = totalUsage - quota;
            extraCharges = extraUnits * extraPerUnit;
        }

        return {
           totalUsage,
           quota,
           extraUnits,
           extraCharges : Number(extraCharges.toFixed(2)),
           plan : subscription.plan
        }
        
    }
}


