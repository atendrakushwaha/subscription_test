import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Subscription } from './entity/subscription.entity';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import { CreateSubscriptionDto } from './dto/createsubscription.dto';

@Injectable()
export class SubscriptionsService {
    constructor(
        @InjectRepository(Subscription)
        private readonly subscriptionRepository: Repository<Subscription>,
    ) {}

    // Implement your service methods here

    async createSubscription(createSubscriptionDto:CreateSubscriptionDto ): Promise<Subscription> {
        const subscription = this.subscriptionRepository.create(createSubscriptionDto);
        return await this.subscriptionRepository.save(subscription);
    }

    async getAllSubscriptions(): Promise<Subscription[]> {
        return await this.subscriptionRepository.find();
    }

  

    async getSubscriptionById(id: string): Promise<Subscription> {
    const subscription = await this.subscriptionRepository.findOneBy({ id });
    if (!subscription) {
        throw new Error('Subscription not found');
    }
    return subscription;
}




}
