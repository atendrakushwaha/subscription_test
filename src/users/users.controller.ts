import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-users.dto';
import { ApiParam } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
    constructor( private readonly usersService: UsersService) {}

    @Post()
    async create(@Body() createUserDto: CreateUserDto) {
        // Logic to create a user
        return await this.usersService.asyncCreate(createUserDto);
    }

    @Get()
    async findAll() {
        // Logic to find all users
        return await this.usersService.findAll();
    }

    @Get(':id')
    @ApiParam({ name: 'id', type: String, description: 'The ID of the user' })
    async findOne(@Body('id') id: string) {
        // Logic to find a user by id
        return await this.usersService.findOne(id);
    }

    @Get(':id/current-usage')
    @ApiParam({ name: 'id', type: String, description: 'The ID of the user' })
    async getCurrentUsage(@Param('id') userId: string) {
        return await this.usersService.getCurrentUsage(userId);
    }

    @Get(':id/subscription-summary')
    @ApiParam({ name: 'id', type: String, description: 'The ID of the user' })
    async getSubscriptionSummary(@Param('id') userId: string) {
        return await this.usersService.getSubscriptionSummary(userId);
    }

}
