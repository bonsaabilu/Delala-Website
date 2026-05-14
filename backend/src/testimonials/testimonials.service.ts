import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';

@Injectable()
export class TestimonialsService {
  constructor(private prisma: PrismaService) { }

  async create(userId: string, dto: CreateTestimonialDto) {
    return this.prisma.testimonial.create({ data: { ...dto, userId } });
  }

  async findByCompany(companyId: string) {
    return this.prisma.testimonial.findMany({
      where: { companyId },
      include: { user: true },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.testimonial.findMany({ where: { userId } });
  }
}
