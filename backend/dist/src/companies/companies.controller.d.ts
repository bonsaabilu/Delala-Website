import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
export declare class CompaniesController {
    private readonly companiesService;
    constructor(companiesService: CompaniesService);
    create(createCompanyDto: CreateCompanyDto): Promise<{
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
    findAll(): Promise<{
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
    }[]>;
    findOne(id: string): Promise<{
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
    } | null>;
    update(id: string, updateCompanyDto: UpdateCompanyDto): Promise<{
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
    remove(id: string): Promise<{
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
