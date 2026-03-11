import { PrismaService } from '../prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
export declare class CompaniesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createCompanyDto: CreateCompanyDto): Promise<{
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
    findAll(): Promise<{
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
    findOne(id: string): Promise<{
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
    } | null>;
    update(id: string, updateCompanyDto: UpdateCompanyDto): Promise<{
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
    remove(id: string): Promise<{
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
    createPromotion(companyId: string, dto: any): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string;
        type: string;
        imageUrl: string | null;
        isVisible: boolean;
        updatedAt: Date;
        companyId: string;
    }>;
    updatePromotion(id: string, dto: any): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string;
        type: string;
        imageUrl: string | null;
        isVisible: boolean;
        updatedAt: Date;
        companyId: string;
    }>;
    deletePromotion(id: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string;
        type: string;
        imageUrl: string | null;
        isVisible: boolean;
        updatedAt: Date;
        companyId: string;
    }>;
    getMyPromotions(companyId: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string;
        type: string;
        imageUrl: string | null;
        isVisible: boolean;
        updatedAt: Date;
        companyId: string;
    }[]>;
    getPublicPromotions(type: string): Promise<({
        company: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        title: string;
        description: string;
        type: string;
        imageUrl: string | null;
        isVisible: boolean;
        updatedAt: Date;
        companyId: string;
    })[]>;
}
