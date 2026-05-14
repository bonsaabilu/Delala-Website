import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    subscribe(req: any, amount: number): Promise<{
        payment: any;
        chapaUrl: string;
    }>;
    chapaWebhook(payload: any): Promise<any>;
}
