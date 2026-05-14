import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
    create(req: any, dto: CreateApplicationDto): Promise<{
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
    getMy(req: any): Promise<({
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
    getForCompany(req: any): Promise<({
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
    getOne(id: string): Promise<({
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
}
