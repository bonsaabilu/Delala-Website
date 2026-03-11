import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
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
