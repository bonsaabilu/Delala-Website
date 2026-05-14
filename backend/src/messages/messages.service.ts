import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async createForUser(userId: string, dto: CreateMessageDto) {
    const application = await this.prisma.application.findUnique({
      where: { id: dto.applicationId },
      select: { id: true, userId: true, companyId: true },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }
    if (application.userId !== userId) {
      throw new ForbiddenException('You can only message on your own applications');
    }

    return this.prisma.message.create({
      data: {
        applicationId: application.id,
        senderRole: 'USER',
        senderUserId: userId,
        content: dto.content,
      },
    });
  }

  async createForCompany(companyId: string, dto: CreateMessageDto) {
    const application = await this.prisma.application.findUnique({
      where: { id: dto.applicationId },
      select: { id: true, userId: true, companyId: true },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }
    if (application.companyId !== companyId) {
      throw new ForbiddenException('You can only message on applications assigned to your company');
    }

    return this.prisma.message.create({
      data: {
        applicationId: application.id,
        senderRole: 'COMPANY',
        senderCompanyId: companyId,
        content: dto.content,
      },
      });
  }

  async findByApplication(applicationId: string) {
    return this.prisma.message.findMany({
      where: { applicationId },
      orderBy: { createdAt: 'asc' },
    });
  }
}

