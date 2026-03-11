import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UserService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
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
    } | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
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
    }>;
}
