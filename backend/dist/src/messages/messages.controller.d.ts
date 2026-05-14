import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
export declare class MessagesController {
    private readonly messagesService;
    constructor(messagesService: MessagesService);
    create(req: any, dto: CreateMessageDto): Promise<{
        id: string;
        createdAt: Date;
        applicationId: string;
        content: string;
        senderRole: string;
        senderUserId: string | null;
        senderCompanyId: string | null;
    }>;
    getForApplication(applicationId: string): Promise<{
        id: string;
        createdAt: Date;
        applicationId: string;
        content: string;
        senderRole: string;
        senderUserId: string | null;
        senderCompanyId: string | null;
    }[]>;
}
