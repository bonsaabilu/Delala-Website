import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';
export declare class MessagesService {
    private prisma;
    constructor(prisma: PrismaService);
    createForUser(userId: string, dto: CreateMessageDto): Promise<{
        id: string;
        createdAt: Date;
        applicationId: string;
        content: string;
        senderRole: string;
        senderUserId: string | null;
        senderCompanyId: string | null;
    }>;
    createForCompany(companyId: string, dto: CreateMessageDto): Promise<{
        id: string;
        createdAt: Date;
        applicationId: string;
        content: string;
        senderRole: string;
        senderUserId: string | null;
        senderCompanyId: string | null;
    }>;
    findByApplication(applicationId: string): Promise<{
        id: string;
        createdAt: Date;
        applicationId: string;
        content: string;
        senderRole: string;
        senderUserId: string | null;
        senderCompanyId: string | null;
    }[]>;
}
