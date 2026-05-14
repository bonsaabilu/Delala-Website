import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAppointmentDto) {
    return this.prisma.appointment.create({ data: dto });
  }

  async findByApplication(applicationId: string) {
    return this.prisma.appointment.findMany({ where: { applicationId } });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.appointment.update({ where: { id }, data: { status } });
  }
}
