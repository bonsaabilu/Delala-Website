import { Controller, Patch, Param, UseGuards, Get, Body } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminController {
  constructor(private adminService: AdminService) { }

  @Patch('approve-company/:id')
  approveCompany(@Param('id') companyId: string) {
    return this.adminService.approveCompany(companyId);
  }

  @Patch('reject-company/:id')
  rejectCompany(@Param('id') companyId: string) {
    return this.adminService.rejectCompany(companyId);
  }

  @Get('pending-companies')
  getPendingCompanies() {
    return this.adminService.getPendingCompanies();
  }

  @Get('approved-companies')
  getApprovedCompanies() {
    return this.adminService.getApprovedCompanies();
  }

  @Get('applications')
  getAllApplications() {
    return this.adminService.getAllApplications();
  }

  @Get('applications/:type')
  getApplicationsByType(@Param('type') type: string) {
    return this.adminService.getApplicationsByType(type);
  }

  @Patch('applications/:id/status')
  updateApplicationStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.adminService.updateApplicationStatus(id, status);
  }
}