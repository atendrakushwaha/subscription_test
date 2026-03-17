import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/users.intity';

import { UsagesModule } from 'src/usages/usages.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    UsagesModule
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService]
})
export class UsersModule {}
