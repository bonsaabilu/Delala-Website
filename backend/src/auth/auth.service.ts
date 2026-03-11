import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) { }

  // User registration
  async registerUser(dto: CreateUserDto) {
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({ data: { ...dto, password: hashed } });
    return this.generateJwt(user.id, user.role);
  }

  // Company registration
  async registerCompany(dto: CreateCompanyDto, licenseFile: Express.Multer.File) {
    const hashed = await bcrypt.hash(dto.password, 10);
    const company = await this.prisma.company.create({
      data: {
        ...dto,
        password: hashed,
        licenseDocument: licenseFile.filename,
        status: 'PENDING',
      },
    });
    return { message: 'Company registered. Pending admin approval.' };
  }

  // Login (user or company or admin)
  async login(email: string, password: string) {
    let account: any = await this.prisma.user.findUnique({ where: { email } });
    let role = 'USER';

    if (!account) {
      account = await this.prisma.company.findUnique({ where: { email } });
      role = 'COMPANY';
    }

    if (!account) {
      account = await this.prisma.admin.findUnique({ where: { email } });
      role = 'ADMIN';
    }

    if (!account) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) throw new Error('Invalid credentials');

    return this.generateJwt(account.id, role);
  }

  private generateJwt(id: string, role: string) {
    return this.jwtService.sign({ sub: id, role });
  }
}