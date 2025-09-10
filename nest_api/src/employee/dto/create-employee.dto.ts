import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @ApiProperty({ description: 'Employee first name', example: 'Jane' })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ description: 'Employee last name', example: 'Smith' })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({ description: 'Employee email address', example: 'jane.smith@company.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Employee phone number', example: '+1234567890' })
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty({ description: 'Employee address', example: '123 Main St, City, State' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ description: 'Employee gender', enum: ['male', 'female', 'other'], example: 'female' })
  @IsEnum(['male', 'female', 'other'])
  gender: 'male' | 'female' | 'other';
}


