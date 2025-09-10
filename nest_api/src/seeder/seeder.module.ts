import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeederService } from './seeder.service';
import { Admin } from '../admin/admin.entity';
import { Employee } from '../employee/employee.entity';
import { Leave } from '../leave/leave.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Admin, Employee, Leave])],
  providers: [SeederService],
  exports: [SeederService],
})
export class SeederModule {}
