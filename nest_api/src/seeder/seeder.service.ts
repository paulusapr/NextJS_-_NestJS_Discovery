import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from '../admin/admin.entity';
import { Employee } from '../employee/employee.entity';
import { Leave } from '../leave/leave.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeederService {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
    @InjectRepository(Leave)
    private readonly leaveRepository: Repository<Leave>,
  ) {}

  async seedData(): Promise<void> {
    // Check if data already exists
    const adminCount = await this.adminRepository.count();
    if (adminCount > 0) {
      console.log('Data already seeded');
      return;
    }

    console.log('Seeding data...');

    // Seed admins
    const adminPasswordHash = await bcrypt.hash('admin123', 10);
    const admins = [
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'admin@company.com',
        dateOfBirth: new Date('1985-03-15'),
        gender: 'male' as const,
        passwordHash: adminPasswordHash,
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.admin@company.com',
        dateOfBirth: new Date('1990-07-22'),
        gender: 'female' as const,
        passwordHash: adminPasswordHash,
      },
      {
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike.admin@company.com',
        dateOfBirth: new Date('1988-11-08'),
        gender: 'male' as const,
        passwordHash: adminPasswordHash,
      },
    ];

    const savedAdmins = await this.adminRepository.save(admins);
    console.log(`Created ${savedAdmins.length} admins`);

    // Seed employees
    const employees = [
      {
        firstName: 'Alice',
        lastName: 'Brown',
        email: 'alice.brown@company.com',
        phoneNumber: '+1234567890',
        address: '123 Main St, New York, NY 10001',
        gender: 'female' as const,
      },
      {
        firstName: 'Bob',
        lastName: 'Wilson',
        email: 'bob.wilson@company.com',
        phoneNumber: '+1234567891',
        address: '456 Oak Ave, Los Angeles, CA 90210',
        gender: 'male' as const,
      },
      {
        firstName: 'Carol',
        lastName: 'Davis',
        email: 'carol.davis@company.com',
        phoneNumber: '+1234567892',
        address: '789 Pine Rd, Chicago, IL 60601',
        gender: 'female' as const,
      },
      {
        firstName: 'David',
        lastName: 'Miller',
        email: 'david.miller@company.com',
        phoneNumber: '+1234567893',
        address: '321 Elm St, Houston, TX 77001',
        gender: 'male' as const,
      },
      {
        firstName: 'Eva',
        lastName: 'Garcia',
        email: 'eva.garcia@company.com',
        phoneNumber: '+1234567894',
        address: '654 Maple Dr, Phoenix, AZ 85001',
        gender: 'female' as const,
      },
      {
        firstName: 'Frank',
        lastName: 'Martinez',
        email: 'frank.martinez@company.com',
        phoneNumber: '+1234567895',
        address: '987 Cedar Ln, Philadelphia, PA 19101',
        gender: 'male' as const,
      },
      {
        firstName: 'Grace',
        lastName: 'Anderson',
        email: 'grace.anderson@company.com',
        phoneNumber: '+1234567896',
        address: '147 Birch Way, San Antonio, TX 78201',
        gender: 'female' as const,
      },
      {
        firstName: 'Henry',
        lastName: 'Taylor',
        email: 'henry.taylor@company.com',
        phoneNumber: '+1234567897',
        address: '258 Spruce St, San Diego, CA 92101',
        gender: 'male' as const,
      },
    ];

    const savedEmployees = await this.employeeRepository.save(employees);
    console.log(`Created ${savedEmployees.length} employees`);

    // Seed leaves
    const leaves = [
      {
        employee: savedEmployees[0],
        reason: 'Family vacation',
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-01-17'),
      },
      {
        employee: savedEmployees[0],
        reason: 'Medical appointment',
        startDate: new Date('2024-02-10'),
        endDate: new Date('2024-02-10'),
      },
      {
        employee: savedEmployees[1],
        reason: 'Wedding',
        startDate: new Date('2024-03-05'),
        endDate: new Date('2024-03-08'),
      },
      {
        employee: savedEmployees[2],
        reason: 'Sick leave',
        startDate: new Date('2024-01-20'),
        endDate: new Date('2024-01-22'),
      },
      {
        employee: savedEmployees[3],
        reason: 'Personal emergency',
        startDate: new Date('2024-02-15'),
        endDate: new Date('2024-02-16'),
      },
      {
        employee: savedEmployees[4],
        reason: 'Holiday',
        startDate: new Date('2024-04-01'),
        endDate: new Date('2024-04-05'),
      },
      {
        employee: savedEmployees[5],
        reason: 'Conference',
        startDate: new Date('2024-03-20'),
        endDate: new Date('2024-03-22'),
      },
      {
        employee: savedEmployees[6],
        reason: 'Maternity leave',
        startDate: new Date('2024-05-01'),
        endDate: new Date('2024-05-31'),
      },
      {
        employee: savedEmployees[7],
        reason: 'Training',
        startDate: new Date('2024-02-25'),
        endDate: new Date('2024-02-27'),
      },
    ];

    const savedLeaves = await this.leaveRepository.save(leaves);
    console.log(`Created ${savedLeaves.length} leave requests`);

    console.log('Data seeding completed successfully!');
    console.log('\n=== Login Credentials ===');
    console.log('Email: admin@company.com');
    console.log('Password: admin123');
    console.log('\nOther admin accounts:');
    console.log('Email: jane.admin@company.com, Password: admin123');
    console.log('Email: mike.admin@company.com, Password: admin123');
  }

  async clearData(): Promise<void> {
    await this.leaveRepository.delete({});
    await this.employeeRepository.delete({});
    await this.adminRepository.delete({});
    console.log('All data cleared');
  }
}
