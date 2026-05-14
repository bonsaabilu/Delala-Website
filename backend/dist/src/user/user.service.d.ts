import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UserService {
    private prisma;
    private supabase;
    constructor(prisma: PrismaService);
    private uploadToSupabase;
    create(createUserDto: CreateUserDto): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        isEmailVerified: boolean;
        emailVerificationToken: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        isEmailVerified: boolean;
        emailVerificationToken: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        isEmailVerified: boolean;
        emailVerificationToken: string | null;
    } | null>;
    update(id: string, updateUserDto: UpdateUserDto, file?: Express.Multer.File): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        isEmailVerified: boolean;
        emailVerificationToken: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        isEmailVerified: boolean;
        emailVerificationToken: string | null;
    }>;
}
