import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    registerUser(dto: CreateUserDto): Promise<string>;
    registerCompany(dto: CreateCompanyDto, licenseFile: Express.Multer.File): Promise<{
        message: string;
    }>;
    login(email: string, password: string): Promise<string>;
    private generateJwt;
}
