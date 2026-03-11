import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) { }

  async create(createCompanyDto: CreateCompanyDto) {
    return this.prisma.company.create({
      data: {
        ...createCompanyDto,
        licenseDocument: createCompanyDto.licenseDocument as string || ''
      }
    });
  }

  async findAll() {
    return this.prisma.company.findMany();
  }

  async findOne(id: string) {
    return this.prisma.company.findUnique({ where: { id } });
  }

  async update(id: string, updateCompanyDto: UpdateCompanyDto) {
    return this.prisma.company.update({
      where: { id },
      data: updateCompanyDto,
    });
  }

  async remove(id: string) {
    return this.prisma.company.delete({ where: { id } });
  }

  // Promotion Management
  async createPromotion(companyId: string, dto: any) {
    return this.prisma.promotion.create({
      data: {
        ...dto,
        companyId,
      },
    });
  }

  async updatePromotion(id: string, dto: any) {
    return this.prisma.promotion.update({
      where: { id },
      data: dto,
    });
  }

  async deletePromotion(id: string) {
    return this.prisma.promotion.delete({ where: { id } });
  }

  async getMyPromotions(companyId: string) {
    return this.prisma.promotion.findMany({
      where: { companyId },
    });
  }

  async getPublicPromotions(type: string) {
    return this.prisma.promotion.findMany({
      where: {
        type,
        isVisible: true,
        company: { status: 'APPROVED' }
      },
      include: { company: true }
    });
  }
}
