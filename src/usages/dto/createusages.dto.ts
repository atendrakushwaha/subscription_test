
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsOptional, IsBoolean, IsDateString, IsUUID, Min } from 'class-validator';

export class CreateUsagesDto {
   @ApiProperty({ description: "The ID of the user subscribing to the plan" })
    @IsUUID()
    userId: string;
   
    @ApiProperty({ description: "The action performed by the user" })
    @IsString()
    action: string;
   
    @ApiProperty({ description: "The number of units used" })
    @IsInt()
    @Min(1)
    usedUnits: number;
   
   
}
