// src/usages/usages.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsagesService } from './usages.service';
import { Usage } from './entity/usages.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usage])],
  providers: [UsagesService],
  exports: [UsagesService, TypeOrmModule], // ✅ Export repository and service
})
export class UsagesModule {}