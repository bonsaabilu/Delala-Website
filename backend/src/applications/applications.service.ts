import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateApplicationDto) {
    return this.prisma.application.create({
      data: {
        ...dto,
        userId,
        status: 'PENDING',
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.application.findMany({
      where: { userId },
      include: { company: true, appointments: true },
    });
  }

  async findByCompany(companyId: string) {
    return this.prisma.application.findMany({
      where: { companyId },
      include: { user: true, appointments: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.application.findUnique({
      where: { id },
      include: { user: true, company: true, appointments: true },
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.application.update({
      where: { id },
      data: { status },
    });
  }

  async remove(id: string) {
    return this.prisma.application.delete({ where: { id } });
  }
}
