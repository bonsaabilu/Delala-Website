import { Controller, Post, Body, UseInterceptors, UploadedFiles, BadRequestException, Get, Query } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register/user')
  async registerUser(@Body() createUserDto: CreateUserDto) {
    try {
      return await this.authService.registerUser(createUserDto);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('register/company')
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'licenseFile', maxCount: 1 },
    { name: 'registrationDocument', maxCount: 1 }
  ]))
  async registerCompany(
    @Body() createCompanyDto: CreateCompanyDto,
    @UploadedFiles() files: { licenseFile?: Express.Multer.File[], registrationDocument?: Express.Multer.File[] }
  ) {
    try {
      const licenseFile = files.licenseFile?.[0];
      const registrationFile = files.registrationDocument?.[0];

      if (!licenseFile) throw new Error('License file is required');

      return await this.authService.registerCompany(createCompanyDto, licenseFile, registrationFile);
    } catch (error: any) {
      console.error("Registration Error:", error);
      throw new BadRequestException(error.message);
    }
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    try {
      return await this.authService.login(loginDto.email, loginDto.password);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  @Get('verify-email')
  async verifyEmail(@Query('token') token: string) {
    try {
      return await this.authService.verifyEmail(token);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }
}
