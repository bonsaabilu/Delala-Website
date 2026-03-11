import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateCompanyDto } from '../companies/dto/create-company.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    registerUser(createUserDto: CreateUserDto): Promise<string>;
    registerCompany(createCompanyDto: CreateCompanyDto, files: {
        licenseFile?: Express.Multer.File[];
        registrationDocument?: Express.Multer.File[];
    }): Promise<{
        message: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        role: string;
        user: {
            email: any;
            id: any;
        };
    }>;
}
