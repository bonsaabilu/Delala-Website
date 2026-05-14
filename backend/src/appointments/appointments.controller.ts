import { Controller, Post, Body, UseGuards, Request, Get, Param, Patch, BadRequestException } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  create(@Body() dto: CreateAppointmentDto) {
    try {
      return this.appointmentsService.create(dto);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @Get('application/:applicationId')
  @UseGuards(JwtAuthGuard)
  getForApplication(@Param('applicationId') applicationId: string) {
    return this.appointmentsService.findByApplication(applicationId);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.appointmentsService.updateStatus(id, status);
  }
}
