import { PrismaService } from '../prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
export declare class CompaniesService {
    private prisma;
    constructor(prisma: PrismaService);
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
