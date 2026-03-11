import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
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
