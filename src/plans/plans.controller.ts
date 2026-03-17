import { Body, Controller, Get, Post } from '@nestjs/common';
import { PlansService } from './plans.service';
import { CreatePlanDto } from './dto/createplan.dto';
import { ApiParam } from '@nestjs/swagger';

@Controller('plans')
export class PlansController {
    constructor(
        private readonly plansService: PlansService
    ) {}

    @Post()
    async create(@Body() createPlanDto: CreatePlanDto) {
        // Logic to create a plan
        return await this.plansService.create(createPlanDto);
    }
    
    @Get('all')
    async findAll() {
        // Logic to find all plans
        return await this.plansService.findAll();
    }

    @Get(':id')
    @ApiParam({ name: 'id'  })
    async findOne(@Body('id') id: string) {
        // Logic to find a plan by id
        return await this.plansService.findOne(id);
    }
}
