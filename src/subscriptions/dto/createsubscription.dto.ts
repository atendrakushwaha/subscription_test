
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsOptional, IsBoolean, IsDateString, IsUUID } from 'class-validator';

export class CreateSubscriptionDto {
   @ApiProperty({ description: "The ID of the user subscribing to the plan" })
    @IsUUID()
    userId: string;

    @ApiProperty({ description: "The ID of the plan to which the user is subscribing" })
    @IsUUID()
    planId: string;

    @ApiProperty({ description: "The start date of the subscription" })
    @IsDateString()
    startDate: Date;

    @ApiProperty({ description: "Indicates whether the subscription is active" })
    @IsOptional()
    @IsBoolean()
    isActive: boolean;
}
