import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UserService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): Promise<{
        fullName: string;
        email: string;
        phone: string;
        password: string;
        hasPassport: boolean;
        id: string;
        role: string;
        createdAt: Date;
    }>;
    findAll(): Promise<{
        fullName: string;
        email: string;
        phone: string;
        password: string;
        hasPassport: boolean;
        id: string;
        role: string;
        createdAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        fullName: string;
        email: string;
        phone: string;
        password: string;
        hasPassport: boolean;
        id: string;
        role: string;
        createdAt: Date;
    } | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        fullName: string;
        email: string;
        phone: string;
        password: string;
        hasPassport: boolean;
        id: string;
        role: string;
        createdAt: Date;
    }>;
    remove(id: string): Promise<{
        fullName: string;
        email: string;
        phone: string;
        password: string;
        hasPassport: boolean;
        id: string;
        role: string;
        createdAt: Date;
    }>;
}
