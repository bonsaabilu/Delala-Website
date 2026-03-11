import { PrismaService } from '../prisma/prisma.service';
export declare class AdminService {
    private prisma;
    constructor(prisma: PrismaService);
    approveCompany(companyId: string): Promise<{
        email: string;
        phone: string;
        password: string;
        id: string;
        role: string;
        createdAt: Date;
        companyName: string;
        countriesSupported: string[];
        licenseDocument: string;
        registrationDocument: string | null;
        status: string;
    }>;
    rejectCompany(companyId: string): Promise<{
        email: string;
        phone: string;
        password: string;
        id: string;
        role: string;
        createdAt: Date;
        companyName: string;
        countriesSupported: string[];
        licenseDocument: string;
        registrationDocument: string | null;
        status: string;
    }>;
}
