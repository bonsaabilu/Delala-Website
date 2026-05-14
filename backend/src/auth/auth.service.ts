import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
import { createClient } from '@supabase/supabase-js';
import { extname } from 'path';

@Injectable()
export class AuthService {
  private supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string);

  constructor(private prisma: PrismaService, private jwtService: JwtService) {
    if (!process.env.SUPABASE_URL) {
      require('dotenv').config();
      this.supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string);
    }
  }

  // User registration
  async registerUser(dto: CreateUserDto) {
    const hashed = await bcrypt.hash(dto.password, 10);
    const token = this.generateRandomToken();
    try {
      const user = await this.prisma.user.create({
        data: { ...dto, password: hashed, isEmailVerified: true },
      });

      // Email verification logic removed to bypass login wait

      return {
        access_token: this.generateJwt(user.id, user.role),
        role: user.role,
        user: { email: user.email, id: user.id }
      };
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new Error('Email is already registered.');
      }
      throw error;
    }
  }

  private async uploadToSupabase(file: Express.Multer.File, bucket: string): Promise<string> {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileName = `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`;

    const { data, error } = await this.supabase.storage
      .from(bucket)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
      });

    if (error) {
      throw new Error(`Failed to upload ${file.fieldname} to Supabase: ${error.message}`);
    }

    const { data: publicUrlData } = this.supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  }

  // Company registration
  async registerCompany(dto: CreateCompanyDto, licenseFile: Express.Multer.File, registrationFile?: Express.Multer.File) {
    const licenseUrl = await this.uploadToSupabase(licenseFile, 'documents');
    let registrationUrl: string | undefined = undefined;

    if (registrationFile) {
      registrationUrl = await this.uploadToSupabase(registrationFile, 'documents');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    // Remove document fields from dto spread to avoid conflicts
    const { licenseDocument, registrationDocument, ...restDto } = dto;

    console.log("PRISMA CREATE DATA:", {
      ...restDto,
      licenseDocument: licenseUrl,
      registrationDocument: registrationUrl,
    });

    try {
      const company = await this.prisma.company.create({
        data: {
          ...restDto,
          password: hashed,
          licenseDocument: licenseUrl,
          registrationDocument: registrationUrl,
          status: 'PENDING',
        },
      });
      return { message: 'Company registered. Pending admin approval.' };
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new Error('Email is already registered.');
      }
      throw error;
    }
  }

  // Login (user or company or admin)
  async login(email: string, password: string) {
    let account: any = await this.prisma.user.findUnique({ where: { email } });
    let role = 'USER';

    // Email varification check removed here

    if (!account) {
      account = await this.prisma.company.findUnique({ where: { email } });
      if (account && account.status !== 'APPROVED') {
        throw new Error('Your company registration is pending admin approval.');
      }
      role = 'COMPANY';
    }

    if (!account) {
      account = await this.prisma.admin.findUnique({ where: { email } });
      role = 'ADMIN';
    }

    if (!account) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const token = this.generateJwt(account.id, role);
    return { access_token: token, role, user: { email: account.email, id: account.id } };
  }

  private generateJwt(id: string, role: string) {
    return this.jwtService.sign({ sub: id, role });
  }

  private generateRandomToken(): string {
    return require('crypto').randomBytes(32).toString('hex');
  }

  private async sendVerificationEmail(email: string, token: string) {
    if (!process.env.RESEND_API_KEY) return;
    const resend = new (require('resend')).Resend(process.env.RESEND_API_KEY);
    try {
      await resend.emails.send({
        from: 'Fenet Delala <onboarding@resend.dev>',
        to: email,
        subject: 'Please verify your email',
        text: `Click the link to verify your account: ${process.env.APP_URL}/verify-email?token=${token}`,
      });
    } catch (e) {
      console.error('verification email failed', e);
    }
  }

  async verifyEmail(token: string) {
    const user = await this.prisma.user.findFirst({ where: { emailVerificationToken: token } });
    if (!user) throw new Error('Invalid or expired token');
    await this.prisma.user.update({
      where: { id: user.id },
      data: { isEmailVerified: true, emailVerificationToken: null },
    });
    return { message: 'Email verified' };
  }
}