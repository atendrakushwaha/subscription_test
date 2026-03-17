import { Module } from '@nestjs/common';
import { PlansService } from './plans.service';
import { PlansController } from './plans.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plans } from './entity/plans.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Plans])
  ],
  providers: [PlansService],
  controllers: [PlansController],
  exports: [PlansService]
})
export class PlansModule {}

