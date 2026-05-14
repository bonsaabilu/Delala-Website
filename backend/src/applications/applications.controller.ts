import { Controller, Post, Body, UseGuards, Request, Get, Patch, Param, BadRequestException } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('USER')
  create(@Request() req, @Body() dto: CreateApplicationDto) {
    try {
      return this.applicationsService.create(req.user.userId, dto);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @Get('my')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('USER')
  getMy(@Request() req) {
    return this.applicationsService.findByUser(req.user.userId);
  }

  @Get('company')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  getForCompany(@Request() req) {
    return this.applicationsService.findByCompany(req.user.userId);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.applicationsService.updateStatus(id, status);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getOne(@Param('id') id: string) {
    return this.applicationsService.findOne(id);
  }
}
