import { Injectable, BadRequestException } from '@nestjs/common';

// use global fetch; if not available you may install node-fetch
declare const fetch: any;
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { SubscriptionsService } from '../subscriptions/subscriptions.service';

@Injectable()
export class PaymentsService {
  constructor(
    private prisma: PrismaService,
    private subscriptionsService: SubscriptionsService,
  ) {}

  async create(dto: CreatePaymentDto) {
    const prisma: any = this.prisma;
    return prisma.payment.create({ data: dto });
  }

  async createSubscriptionPayment(companyId: string, amount: number) {
    // record pending payment and generate chapa checkout link
    const prisma: any = this.prisma;
    const payment = await prisma.payment.create({
      data: {
        companyId,
        amount,
        currency: 'ETB',
        status: 'PENDING',
      },
    });

    // call chapa to get checkout link
    const chapaUrl = await this.requestChapaCheckout(amount, payment.id);
    return { payment, chapaUrl };
  }

  private async requestChapaCheckout(amount: number, paymentId: string): Promise<string> {
    // using fetch; Chapa expects certain payloads.
    const token = process.env.CHAPA_SECRET_KEY;
    if (!token) throw new BadRequestException('Missing Chapa secret key');

    const body = {
      amount,
      currency: 'ETB',
      tx_ref: paymentId,
      // callback URL should be set to our webhook handler
      callback_url: process.env.CHAPA_CALLBACK_URL || '',
      // you can customise other details (customer, title, etc)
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
      throw new BadRequestException('Failed to initialize chapa transaction');
    }
    return data.data.checkout_url;
  }

  async handleChapaWebhook(payload: any) {
    // verify event and update payment & subscription
    const { tx_ref, status } = payload;
    const prisma: any = this.prisma;
    const payment = await prisma.payment.findUnique({ where: { id: tx_ref } });
    if (!payment) return null;

    const updated = await prisma.payment.update({
      where: { id: tx_ref },
      data: { status: status.toUpperCase() },
    });

    if (status === 'success' && payment.companyId) {
      // create subscription for one month by default for example
      const start = new Date();
      const end = new Date();
      end.setMonth(end.getMonth() + 1);
      await this.subscriptionsService.create({ companyId: payment.companyId, endDate: end.toISOString(), status: 'ACTIVE' });
    }

    return updated;
  }
}
