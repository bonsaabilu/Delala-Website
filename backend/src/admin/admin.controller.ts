import { Controller, Patch, Param, UseGuards, Get } from '@nestjs/common';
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
}