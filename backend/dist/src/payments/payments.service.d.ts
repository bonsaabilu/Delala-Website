import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { SubscriptionsService } from '../subscriptions/subscriptions.service';
export declare class PaymentsService {
    private prisma;
    private subscriptionsService;
    constructor(prisma: PrismaService, subscriptionsService: SubscriptionsService);
    create(dto: CreatePaymentDto): Promise<any>;
    createSubscriptionPayment(companyId: string, amount: number): Promise<{
        payment: any;
        chapaUrl: string;
    }>;
    private requestChapaCheckout;
    handleChapaWebhook(payload: any): Promise<any>;
}
