import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsagesService } from './usages.service';
import { Usage } from './entity/usages.entity';
import { CreateUsagesDto } from './dto/createusages.dto';

@Controller('usages')
export class UsagesController {
    constructor(
        private readonly usagesService: UsagesService,
    ) {}

    @Post()
    create(@Body() createUsageDto: CreateUsagesDto): Promise<Usage> {
        return this.usagesService.createUsage(createUsageDto);
    }

    @Get(':id')
    findOne(@Body('id') id: string) {
        // Logic to find a usage by id
        return this.usagesService.getUsageById(id);
    }

    @Get('user/:userId')
    findByUserId(@Body('userId') userId: string) {
        // Logic to find usages by user id
        return this.usagesService.getUsagesByUserId(userId);
    }

    @Get()
    findAll() {
        // Logic to find all usages
        return this.usagesService.findAll();
    }
}
