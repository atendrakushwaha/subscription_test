import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Usage } from './entity/usages.entity';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import { CreateUsagesDto } from './dto/createusages.dto';
import { Between } from 'typeorm/browser/find-options/operator/Between.js';

@Injectable()
export class UsagesService {
    constructor(
        @InjectRepository(Usage)
        private readonly usageRepository: Repository<Usage>,
    ) {}

    async createUsage(createUsageDto: CreateUsagesDto): Promise<Usage> {
        const usage = this.usageRepository.create(createUsageDto);
        return await this.usageRepository.save(usage);
    }

    async getUsageById(id: string): Promise<Usage> {
        const usage = await this.usageRepository.findOneBy({ id });
        if (!usage) {
            throw new Error('Usage not found');
        }
        return usage;
    }

    async getUsagesByUserId(userId: string): Promise<Usage[]> {
        return await this.usageRepository.findBy({ userId });
    }

    

    async findAll(): Promise<Usage[]> {
        return await this.usageRepository.find();
    }

    async getMonthlyUsage(userId: string): Promise<number> {
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
        const endOfMonth = new Date(startOfMonth.getFullYear(), startOfMonth.getMonth() + 1, 1);
        const usages = await this.usageRepository.find({ where: { userId, createdAt: Between(startOfMonth, endOfMonth) } });
        let totalUsage = 0;
        for (const usage of usages) {
            totalUsage += usage.usedUnits;
        }
        return totalUsage;
    }



}
