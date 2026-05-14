import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
export declare class SubscriptionsController {
    private readonly subscriptionsService;
    constructor(subscriptionsService: SubscriptionsService);
    create(req: any, dto: CreateSubscriptionDto): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        companyId: string | null;
        endDate: Date;
    }>;
    getActive(req: any): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        companyId: string | null;
        endDate: Date;
    }[]>;
}
