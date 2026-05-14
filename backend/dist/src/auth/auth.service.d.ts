import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    private supabase;
    constructor(prisma: PrismaService, jwtService: JwtService);
    registerUser(dto: CreateUserDto): Promise<{
        access_token: string;
        role: string;
        user: {
            email: string;
            id: string;
        };
    }>;
    private uploadToSupabase;
    registerCompany(dto: CreateCompanyDto, licenseFile: Express.Multer.File, registrationFile?: Express.Multer.File): Promise<{
        message: string;
    }>;
    login(email: string, password: string): Promise<{
        access_token: string;
        role: string;
        user: {
            email: any;
            id: any;
        };
    }>;
    private generateJwt;
    private generateRandomToken;
    private sendVerificationEmail;
    verifyEmail(token: string): Promise<{
        message: string;
    }>;
}
