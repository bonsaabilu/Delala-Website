import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) { }

  async approveCompany(companyId: string) {
    return this.prisma.company.update({
      where: { id: companyId },
      data: { status: 'APPROVED' },
    });
  }

  async rejectCompany(companyId: string) {
    return this.prisma.company.update({
      where: { id: companyId },
      data: { status: 'REJECTED' },
    });
  }
}