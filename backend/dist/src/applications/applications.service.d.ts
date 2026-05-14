import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
export declare class ApplicationsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateApplicationDto): Promise<{
        id: string;
        email: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        status: string;
        type: string;
        updatedAt: Date;
        companyId: string | null;
        destination: string;
        userId: string;
    }>;
    findByUser(userId: string): Promise<({
        company: {
            id: string;
            email: string;
            password: string;
            role: string;
            createdAt: Date;
            phone: string;
            companyName: string;
            countriesSupported: string[];
            description: string | null;
            logoUrl: string | null;
            videoUrl: string | null;
            licenseDocument: string | null;
            registrationDocument: string | null;
            status: string;
            approvedAt: Date | null;
        } | null;
        appointments: {
            id: string;
            createdAt: Date;
            status: string;
            updatedAt: Date;
            scheduledAt: Date;
            applicationId: string;
            notes: string | null;
        }[];
    } & {
        id: string;
        email: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        status: string;
        type: string;
        updatedAt: Date;
        companyId: string | null;
        destination: string;
        userId: string;
    })[]>;
    findByCompany(companyId: string): Promise<({
        user: {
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
        };
        appointments: {
            id: string;
            createdAt: Date;
            status: string;
            updatedAt: Date;
            scheduledAt: Date;
            applicationId: string;
            notes: string | null;
        }[];
    } & {
        id: string;
        email: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        status: string;
        type: string;
        updatedAt: Date;
        companyId: string | null;
        destination: string;
        userId: string;
    })[]>;
    findOne(id: string): Promise<({
        user: {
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
        };
        company: {
            id: string;
            email: string;
            password: string;
            role: string;
            createdAt: Date;
            phone: string;
            companyName: string;
            countriesSupported: string[];
            description: string | null;
            logoUrl: string | null;
            videoUrl: string | null;
            licenseDocument: string | null;
            registrationDocument: string | null;
            status: string;
            approvedAt: Date | null;
        } | null;
        appointments: {
            id: string;
            createdAt: Date;
            status: string;
            updatedAt: Date;
            scheduledAt: Date;
            applicationId: string;
            notes: string | null;
        }[];
    } & {
        id: string;
        email: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        status: string;
        type: string;
        updatedAt: Date;
        companyId: string | null;
        destination: string;
        userId: string;
    }) | null>;
    updateStatus(id: string, status: string): Promise<{
        id: string;
        email: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        status: string;
        type: string;
        updatedAt: Date;
        companyId: string | null;
        destination: string;
        userId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        email: string;
        createdAt: Date;
        fullName: string;
        phone: string;
        hasPassport: boolean;
        status: string;
        type: string;
        updatedAt: Date;
        companyId: string | null;
        destination: string;
        userId: string;
    }>;
}
