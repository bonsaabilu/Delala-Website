"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const subscriptions_service_1 = require("../subscriptions/subscriptions.service");
let PaymentsService = class PaymentsService {
    prisma;
    subscriptionsService;
    constructor(prisma, subscriptionsService) {
        this.prisma = prisma;
        this.subscriptionsService = subscriptionsService;
    }
    async create(dto) {
        const prisma = this.prisma;
        return prisma.payment.create({ data: dto });
    }
    async createSubscriptionPayment(companyId, amount) {
        const prisma = this.prisma;
        const payment = await prisma.payment.create({
            data: {
                companyId,
                amount,
                currency: 'ETB',
                status: 'PENDING',
            },
        });
        const chapaUrl = await this.requestChapaCheckout(amount, payment.id);
        return { payment, chapaUrl };
    }
    async requestChapaCheckout(amount, paymentId) {
        const token = process.env.CHAPA_SECRET_KEY;
        if (!token)
            throw new common_1.BadRequestException('Missing Chapa secret key');
        const body = {
            amount,
            currency: 'ETB',
            tx_ref: paymentId,
            callback_url: process.env.CHAPA_CALLBACK_URL || '',
        };
        const res = await fetch('https://api.chapa.com/v1/transaction/initialize', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        const data = await res.json();
        if (!data || !data.data || !data.data.checkout_url) {
            throw new common_1.BadRequestException('Failed to initialize chapa transaction');
        }
        return data.data.checkout_url;
    }
    async handleChapaWebhook(payload) {
        const { tx_ref, status } = payload;
        const prisma = this.prisma;
        const payment = await prisma.payment.findUnique({ where: { id: tx_ref } });
        if (!payment)
            return null;
        const updated = await prisma.payment.update({
            where: { id: tx_ref },
            data: { status: status.toUpperCase() },
        });
        if (status === 'success' && payment.companyId) {
            const start = new Date();
            const end = new Date();
            end.setMonth(end.getMonth() + 1);
            await this.subscriptionsService.create({ companyId: payment.companyId, endDate: end.toISOString(), status: 'ACTIVE' });
        }
        return updated;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        subscriptions_service_1.SubscriptionsService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map