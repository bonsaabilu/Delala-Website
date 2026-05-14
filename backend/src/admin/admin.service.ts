import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Resend } from 'resend';

@Injectable()
export class AdminService {
  private resend: Resend;

  constructor(
    private prisma: PrismaService,
  ) {
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

  async approveCompany(companyId: string) {
    const updated = await this.prisma.company.update({
      where: { id: companyId },
      data: { status: 'APPROVED', approvedAt: new Date() },
    });

    try {
      if (process.env.RESEND_API_KEY) {
        const { data, error } = await this.resend.emails.send({
          from: 'Fenet Delala <onboarding@resend.dev>',
          to: updated.email,
          subject: 'Fenet Delala - Registration Approved!',
          text: `Hello ${updated.companyName},\n\nYour registration with Fenet Delala has been APPROVED!\nYou can now log in to your dashboard to post opportunities and create promotions.\n\nBest,\nAdmin Team`,
        });
        if (error) {
          console.error('Resend API Error (Approval):', error);
        } else {
          console.log('Approval email sent via Resend to', updated.email, data);
        }
      } else {
        console.log('RESEND_API_KEY not found. Skipping email sending.');
      }
    } catch (e) {
      console.error('Failed to send approval email via Resend:', e);
    }

    return updated;
  }

  async rejectCompany(companyId: string) {
    const updated = await this.prisma.company.update({
      where: { id: companyId },
      data: { status: 'REJECTED' },
    });

    try {
      if (process.env.RESEND_API_KEY) {
        const { data, error } = await this.resend.emails.send({
          from: 'Fenet Delala <onboarding@resend.dev>',
          to: updated.email,
          subject: 'Fenet Delala - Registration Rejected',
          text: `Hello ${updated.companyName},\n\nUnfortunately, your registration with Fenet Delala has been REJECTED. Please contact support if you believe this is a mistake or need more clarification.\n\nBest,\nAdmin Team`,
        });
        if (error) {
          console.error('Resend API Error (Rejection):', error);
        } else {
          console.log('Rejection email sent via Resend to', updated.email, data);
        }
      } else {
        console.log('RESEND_API_KEY not found. Skipping email sending.');
      }
    } catch (e) {
      console.error('Failed to send rejection email via Resend:', e);
    }

    return updated;
  }

  async getPendingCompanies() {
    return this.prisma.company.findMany({
      where: { status: 'PENDING' },
    });
  }

  async getApprovedCompanies() {
    return this.prisma.company.findMany({
      where: { status: 'APPROVED' },
      orderBy: { approvedAt: 'desc' },
    });
  }

  async getAllApplications() {
    return this.prisma.application.findMany({
      include: { user: true, company: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getApplicationsByType(type: string) {
    return this.prisma.application.findMany({
      where: { type: type.toUpperCase() },
      include: { user: true, company: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateApplicationStatus(id: string, status: string) {
    const existing = await this.prisma.application.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Application not found');
    return this.prisma.application.update({
      where: { id },
      data: { status },
      include: { user: true, company: true },
    });
  }
}