import { Controller, Post, Body, UseGuards, Request, Get, Param, BadRequestException } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  create(@Request() req, @Body() dto: CreateSubscriptionDto) {
    try {
      // ensure companyId matches
      return this.subscriptionsService.create({ ...dto, companyId: req.user.userId });
    } catch (e) {
      throw new BadRequestException(e.message);
    }
  }

  @Get('active')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  getActive(@Request() req) {
    return this.subscriptionsService.findActiveByCompany(req.user.userId);
  }
}
