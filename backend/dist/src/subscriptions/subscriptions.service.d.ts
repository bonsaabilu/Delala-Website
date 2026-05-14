import { PrismaService } from '../prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
export declare class SubscriptionsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateSubscriptionDto): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        companyId: string | null;
        endDate: Date;
    }>;
    findActiveByCompany(companyId: string): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        companyId: string | null;
        endDate: Date;
    }[]>;
    expire(id: string): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        companyId: string | null;
        endDate: Date;
    }>;
}
