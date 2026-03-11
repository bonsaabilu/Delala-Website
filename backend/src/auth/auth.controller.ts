import { Controller, Post, Body, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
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
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('register/company')
  @UseInterceptors(FileInterceptor('licenseFile'))
  async registerCompany(
    @Body() createCompanyDto: CreateCompanyDto,
    @UploadedFile() file: any
  ) {
    try {
      if (!file) throw new Error('License file is required');
      return await this.authService.registerCompany(createCompanyDto, file);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    try {
      const token = await this.authService.login(loginDto.email, loginDto.password);
      return { access_token: token };
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
