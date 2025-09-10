import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
  ) {}

  async create(createDto: CreateAdminDto): Promise<Admin> {
    const existing = await this.adminRepository.findOne({ where: { email: createDto.email } });
    if (existing) throw new ConflictException('Email already in use');

    const passwordHash = await bcrypt.hash(createDto.password, 10);
    const admin = this.adminRepository.create({
      firstName: createDto.firstName,
      lastName: createDto.lastName,
      email: createDto.email,
      dateOfBirth: createDto.dateOfBirth ? new Date(createDto.dateOfBirth) : null,
      gender: createDto.gender,
      passwordHash,
    });
    return this.adminRepository.save(admin);
  }

  findAll(): Promise<Admin[]> {
    return this.adminRepository.find();
  }

  async findOne(id: number): Promise<Admin> {
    const admin = await this.adminRepository.findOne({ where: { id } });
    if (!admin) throw new NotFoundException('Admin not found');
    return admin;
  }

  async findByEmailWithPassword(email: string): Promise<Admin | null> {
    return this.adminRepository
      .createQueryBuilder('admin')
      .addSelect('admin.passwordHash')
      .where('admin.email = :email', { email })
      .getOne();
  }

  async update(id: number, updateDto: UpdateAdminDto): Promise<Admin> {
    const admin = await this.findOne(id);
    if (updateDto.email && updateDto.email !== admin.email) {
      const existing = await this.adminRepository.findOne({ where: { email: updateDto.email } });
      if (existing) throw new ConflictException('Email already in use');
    }
    if (updateDto.password) {
      admin.passwordHash = await bcrypt.hash(updateDto.password, 10);
      delete (updateDto as any).password;
    }
    Object.assign(admin, updateDto);
    return this.adminRepository.save(admin);
  }

  async remove(id: number): Promise<void> {
    const admin = await this.findOne(id);
    await this.adminRepository.remove(admin);
  }
}


