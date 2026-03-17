import { Controller, Post } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { Subscription } from './entity/subscription.entity';
import { CreateSubscriptionDto } from './dto/createsubscription.dto';

@Controller('subscriptions')
export class SubscriptionsController {
    constructor(
        private readonly subscriptionsService: SubscriptionsService,
    ) {}

    @Post()
    async createSubscription(createSubscriptionDto:CreateSubscriptionDto ): Promise<Subscription> {
        return await this.subscriptionsService.createSubscription(createSubscriptionDto);
    }

    async getAllSubscriptions(): Promise<Subscription[]> {
        return await this.subscriptionsService.getAllSubscriptions();
    }

    async getSubscriptionById(id: string): Promise<Subscription> {
        return await this.subscriptionsService.getSubscriptionById(id);
    }
}
