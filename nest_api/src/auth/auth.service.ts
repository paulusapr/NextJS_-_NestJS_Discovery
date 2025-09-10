import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AdminService } from '../admin/admin.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly adminService: AdminService, private readonly jwtService: JwtService) {}

  async validateAdmin(email: string, password: string) {
    const admin = await this.adminService.findByEmailWithPassword(email);
    if (!admin) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return admin;
  }

  async login(email: string, password: string) {
    const admin = await this.validateAdmin(email, password);
    const payload = { sub: admin.id, email: admin.email };
    const accessToken = await this.jwtService.signAsync(payload);
    return { accessToken };
  }
}


