import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Leave } from './leave.entity';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UpdateLeaveDto } from './dto/update-leave.dto';
import { Employee } from '../employee/employee.entity';

@Injectable()
export class LeaveService {
  constructor(
    @InjectRepository(Leave)
    private readonly leaveRepository: Repository<Leave>,
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

  async create(dto: CreateLeaveDto): Promise<Leave> {
    const employee = await this.employeeRepository.findOne({ where: { id: dto.employeeId } });
    if (!employee) throw new NotFoundException('Employee not found');

    const startDate = new Date(dto.startDate);
    const endDate = new Date(dto.endDate);
    if (endDate < startDate) throw new BadRequestException('End date must be after start date');

    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (days <= 0) throw new BadRequestException('Invalid date range');

    // Rule 1: Max 12 leave days per year
    const yearStart = new Date(startDate.getFullYear(), 0, 1);
    const yearEnd = new Date(startDate.getFullYear(), 11, 31);
    const leavesThisYear = await this.leaveRepository.find({
      where: {
        employee: { id: employee.id },
        startDate: Between(yearStart, yearEnd),
      },
    });
    const usedDays = leavesThisYear.reduce((sum, l) => {
      const d = Math.ceil((l.endDate.getTime() - l.startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      return sum + d;
    }, 0);
    if (usedDays + days > 12) {
      throw new BadRequestException('Exceeds 12 leave days per year');
    }

    // Rule 2: Only 1 leave day in the same month
    const monthStart = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    const monthEnd = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);
    const existingThisMonth = await this.leaveRepository.findOne({
      where: {
        employee: { id: employee.id },
        startDate: Between(monthStart, monthEnd),
      },
    });
    if (existingThisMonth) {
      throw new BadRequestException('Only one leave request per month is allowed');
    }

    const leave = this.leaveRepository.create({
      employee,
      reason: dto.reason,
      startDate,
      endDate,
    });
    return this.leaveRepository.save(leave);
  }

  findAll(): Promise<Leave[]> {
    return this.leaveRepository.find({ relations: ['employee'] });
  }

  async findOne(id: number): Promise<Leave> {
    const leave = await this.leaveRepository.findOne({ where: { id }, relations: ['employee'] });
    if (!leave) throw new NotFoundException('Leave not found');
    return leave;
  }

  async update(id: number, dto: UpdateLeaveDto): Promise<Leave> {
    const leave = await this.findOne(id);
    if (dto.employeeId) {
      const employee = await this.employeeRepository.findOne({ where: { id: dto.employeeId } });
      if (!employee) throw new NotFoundException('Employee not found');
      (leave as any).employee = employee;
    }
    if (dto.startDate) leave.startDate = new Date(dto.startDate);
    if (dto.endDate) leave.endDate = new Date(dto.endDate);
    if (leave.endDate < leave.startDate) throw new BadRequestException('End date must be after start date');
    return this.leaveRepository.save(leave);
  }

  async remove(id: number): Promise<void> {
    const leave = await this.findOne(id);
    await this.leaveRepository.remove(leave);
  }
}


