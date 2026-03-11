import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CreatePromotionDto } from './dto/create-promotion.dto';
export declare class CompaniesController {
    private readonly companiesService;
    constructor(companiesService: CompaniesService);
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
    createPromotion(req: any, dto: CreatePromotionDto): Promise<{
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
    getMyPromotions(req: any): Promise<{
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
}
