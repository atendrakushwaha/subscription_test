import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { PlansModule } from './plans/plans.module';
import { UsagesModule } from './usages/usages.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Atendra@123',
      database: 'Billing',
      synchronize: true,
      autoLoadEntities: true,
    }),
    SubscriptionsModule,
    UsersModule,
    PlansModule,
    UsagesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
