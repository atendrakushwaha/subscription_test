import { Module } from '@nestjs/common';
import { UsagesService } from './usages.service';
import { UsagesController } from './usages.controller';
import { Type } from 'class-transformer';
import { Usage } from './entity/usages.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usage])
  ],
  providers: [UsagesService],
  controllers: [UsagesController],
  exports: [UsagesService]
})
export class UsagesModule {}
