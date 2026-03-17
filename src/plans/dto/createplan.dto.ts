import { ApiProperty } from "@nestjs/swagger";

export class CreatePlanDto {
    @ApiProperty({ example: 'Basic Plan', description: 'The name of the plan' })
    name: string;
    @ApiProperty({ example: 1000, description: 'The monthly quota for the plan' })
    monthlyQuota: number;
    @ApiProperty({ example: 0.10, description: 'The extra charge per unit for the plan' })
    extraChargePerUnit: number;
}