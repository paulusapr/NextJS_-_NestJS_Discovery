import { IsDateString, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLeaveDto {
  @ApiProperty({ description: 'Employee ID', example: 1, minimum: 1 })
  @IsInt()
  @Min(1)
  employeeId: number;

  @ApiProperty({ description: 'Reason for leave', example: 'Family vacation' })
  @IsString()
  @IsNotEmpty()
  reason: string;

  @ApiProperty({ description: 'Leave start date', example: '2024-01-15' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ description: 'Leave end date', example: '2024-01-17' })
  @IsDateString()
  endDate: string;
}


