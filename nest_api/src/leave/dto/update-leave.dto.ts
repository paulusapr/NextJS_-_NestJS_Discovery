import { CreateLeaveDto } from './create-leave.dto';
import { IsOptional, IsString, IsDateString, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateLeaveDto {
  @ApiProperty({ description: 'Employee ID', example: 1, minimum: 1, required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  employeeId?: number;

  @ApiProperty({ description: 'Reason for leave', example: 'Family vacation', required: false })
  @IsOptional()
  @IsString()
  reason?: string;

  @ApiProperty({ description: 'Leave start date', example: '2024-01-15', required: false })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiProperty({ description: 'Leave end date', example: '2024-01-17', required: false })
  @IsOptional()
  @IsDateString()
  endDate?: string;
}


