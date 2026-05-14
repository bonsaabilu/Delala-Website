import { Controller, Post, Body, UseGuards, Request, Get, Param, BadRequestException } from '@nestjs/common';
import { TestimonialsService } from './testimonials.service';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('testimonials')
export class TestimonialsController {
  constructor(private readonly testimonialsService: TestimonialsService) { }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('USER')
  create(@Request() req, @Body() dto: CreateTestimonialDto) {
    try {
      // attach userId from token
      return this.testimonialsService.create(req.user.userId, dto);
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @Get('company/:companyId')
  getForCompany(@Param('companyId') companyId: string) {
    return this.testimonialsService.findByCompany(companyId);
  }

  @Get('user/:userId')
  @UseGuards(JwtAuthGuard)
  getForUser(@Param('userId') userId: string) {
    return this.testimonialsService.findByUser(userId);
  }
}
