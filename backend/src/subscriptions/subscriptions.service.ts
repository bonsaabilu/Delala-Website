import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateSubscriptionDto) {
    return this.prisma.subscription.create({ data: dto });
  }

  async findActiveByCompany(companyId: string) {
    return this.prisma.subscription.findMany({
      where: { companyId, status: 'ACTIVE' },
    });
  }

  async expire(id: string) {
    return this.prisma.subscription.update({ where: { id }, data: { status: 'EXPIRED' } });
  }
}
