import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private mailerService: MailerService
  ) { }

  async approveCompany(companyId: string) {
    const updated = await this.prisma.company.update({
      where: { id: companyId },
      data: { status: 'APPROVED' },
    });

    try {
      await this.mailerService.sendMail({
        to: updated.email,
        subject: 'Fenet Delala - Registration Approved!',
        text: `Hello ${updated.companyName},\n\nYour registration with Fenet Delala has been APPROVED!\nYou can now log in to your dashboard to post opportunities and create promotions.\n\nBest,\nAdmin Team`,
      });
      console.log('Approval email sent to', updated.email);
    } catch (e) {
      console.error('Failed to send approval email:', e);
    }

    return updated;
  }

  async rejectCompany(companyId: string) {
    const updated = await this.prisma.company.update({
      where: { id: companyId },
      data: { status: 'REJECTED' },
    });

    try {
      await this.mailerService.sendMail({
        to: updated.email,
        subject: 'Fenet Delala - Registration Rejected',
        text: `Hello ${updated.companyName},\n\nUnfortunately, your registration with Fenet Delala has been REJECTED. Please contact support if you believe this is a mistake or need more clarification.\n\nBest,\nAdmin Team`,
      });
      console.log('Rejection email sent to', updated.email);
    } catch (e) {
      console.error('Failed to send rejection email:', e);
    }

    return updated;
  }

  async getPendingCompanies() {
    return this.prisma.company.findMany({
      where: { status: 'PENDING' },
    });
  }
}