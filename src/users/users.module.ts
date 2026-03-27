// src/users/users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entity/users.intity';
import { Subscription } from 'src/subscriptions/entity/subscription.entity';
import { UsagesModule } from 'src/usages/usages.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Subscription]), // ✅ Subscription repository included
    UsagesModule, // ✅ UsagesService + UsageRepository available
  ],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}