import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/users.intity';
import { Usage } from 'src/usages/entity/usages.entity';
import { Subscription } from 'src/subscriptions/entity/subscription.entity';
import { UsagesService } from 'src/usages/usages.service';
import { CreateUserDto } from './dto/create-users.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(Usage)
    private readonly usageRepository: Repository<Usage>,

    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>, // ✅ Inject Subscription

    private readonly usagesService: UsagesService,
  ) {}

  // Create user
  async asyncCreate(createUserDto: CreateUserDto) {
    const user = this.userRepo.create(createUserDto);
    return await this.userRepo.save(user);
  }

  // Find all users
  async findAll() {
    return this.userRepo.find();
  }
  

  // Find one user by ID
  async findOne(id: string) {
    return this.userRepo.findOneBy({ id });
  }

  // Get current usage for a user
  async getCurrentUsage(userId: string) {
    const subscription = await this.subscriptionRepository.findOne({
      where: { userId, isActive: true },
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
      plan: subscription.plan,
    };
  }

  // Get subscription summary
  async getSubscriptionSummary(userId: string) {
    const subscription = await this.subscriptionRepository.findOne({
      where: { userId, isActive: true },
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
      extraCharges: Number(extraCharges.toFixed(2)),
      plan: subscription.plan,
    };
  }
}