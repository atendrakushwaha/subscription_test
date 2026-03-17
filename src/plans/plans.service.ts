import { Injectable } from '@nestjs/common';
import { CreatePlanDto } from './dto/createplan.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Plans } from './entity/plans.entity';
import { Repository } from 'typeorm/browser/repository/Repository.js';

@Injectable()
export class PlansService {
    constructor(
        @InjectRepository(Plans)
        private plansRepository: Repository<Plans>

    ) {}

    async create(createPlanDto: CreatePlanDto) {
        // Logic to create a plan

        const plan = this.plansRepository.create(createPlanDto);
        return await this.plansRepository.save(plan);
    }

    async findAll() {
        // Logic to find all plans
        return await this.plansRepository.find();
    }

    async findOne(id: string) {
        // Logic to find a plan by id
        return await this.plansRepository.findOneBy({ id });
    }
}
