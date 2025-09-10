import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { LeaveService } from './leave.service';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UpdateLeaveDto } from './dto/update-leave.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Leave Management')
@UseGuards(JwtAuthGuard)
@Controller('leaves')
export class LeaveController {
  constructor(private readonly leaveService: LeaveService) {}

  @ApiOperation({ summary: 'Get all leave requests' })
  @ApiResponse({ status: 200, description: 'List of all leave requests with employee details' })
  @ApiBearerAuth('JWT-auth')
  @Get()
  findAll() {
    return this.leaveService.findAll();
  }

  @ApiOperation({ summary: 'Get leave request by ID' })
  @ApiResponse({ status: 200, description: 'Leave request details with employee information' })
  @ApiResponse({ status: 404, description: 'Leave request not found' })
  @ApiParam({ name: 'id', description: 'Leave request ID', example: 1 })
  @ApiBearerAuth('JWT-auth')
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.leaveService.findOne(id);
  }

  @ApiOperation({ summary: 'Create new leave request' })
  @ApiResponse({ status: 201, description: 'Leave request created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid date range or business rule violation' })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  @ApiBearerAuth('JWT-auth')
  @Post()
  create(@Body() dto: CreateLeaveDto) {
    return this.leaveService.create(dto);
  }

  @ApiOperation({ summary: 'Update leave request' })
  @ApiResponse({ status: 200, description: 'Leave request updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid date range' })
  @ApiResponse({ status: 404, description: 'Leave request or employee not found' })
  @ApiParam({ name: 'id', description: 'Leave request ID', example: 1 })
  @ApiBearerAuth('JWT-auth')
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLeaveDto) {
    return this.leaveService.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete leave request' })
  @ApiResponse({ status: 200, description: 'Leave request deleted successfully' })
  @ApiResponse({ status: 404, description: 'Leave request not found' })
  @ApiParam({ name: 'id', description: 'Leave request ID', example: 1 })
  @ApiBearerAuth('JWT-auth')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.leaveService.remove(id);
  }
}


