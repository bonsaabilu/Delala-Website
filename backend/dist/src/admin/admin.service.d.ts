import { PrismaService } from '../prisma/prisma.service';
import { MailerService } from '@nestjs-modules/mailer';
export declare class AdminService {
    private prisma;
    private mailerService;
    constructor(prisma: PrismaService, mailerService: MailerService);
    approveCompany(companyId: string): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        phone: string;
        companyName: string;
        countriesSupported: string[];
        licenseDocument: string | null;
        registrationDocument: string | null;
        status: string;
    }>;
    rejectCompany(companyId: string): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        phone: string;
        companyName: string;
        countriesSupported: string[];
        licenseDocument: string | null;
        registrationDocument: string | null;
        status: string;
    }>;
    getPendingCompanies(): Promise<{
        id: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
        phone: string;
        companyName: string;
        countriesSupported: string[];
        licenseDocument: string | null;
        registrationDocument: string | null;
        status: string;
    }[]>;
}
