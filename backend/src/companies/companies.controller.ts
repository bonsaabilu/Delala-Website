import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreatePromotionDto } from './dto/create-promotion.dto';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) { }

  @Post()
  create(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companiesService.create(createCompanyDto);
  }

  @Get()
  findAll() {
    return this.companiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.companiesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCompanyDto: UpdateCompanyDto) {
    return this.companiesService.update(id, updateCompanyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.companiesService.remove(id);
  }

  // Public Promotions
  @Get('public/promotions/:type')
  getPublicPromotions(@Param('type') type: string) {
    return this.companiesService.getPublicPromotions(type);
  }

  // Company Promotion Management
  @Post('my/promotions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  createPromotion(@Request() req, @Body() dto: CreatePromotionDto) {
    return this.companiesService.createPromotion(req.user.userId, dto);
  }

  @Get('my/promotions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  getMyPromotions(@Request() req) {
    return this.companiesService.getMyPromotions(req.user.userId);
  }

  @Patch('my/promotions/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  updatePromotion(@Param('id') id: string, @Body() dto: any) {
    return this.companiesService.updatePromotion(id, dto);
  }

  @Delete('my/promotions/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  deletePromotion(@Param('id') id: string) {
    return this.companiesService.deletePromotion(id);
  }
}
