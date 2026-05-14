import { Controller, Post, Body, UseGuards, Request, BadRequestException, Get } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // initiate a subscription payment (company)
  @Post('subscription')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('COMPANY')
  async subscribe(@Request() req, @Body('amount') amount: number) {
    if (!amount) throw new BadRequestException('Amount is required');
    return this.paymentsService.createSubscriptionPayment(req.user.userId, amount);
  }

  // webhook endpoint (no auth)
  @Post('webhook/chapa')
  async chapaWebhook(@Body() payload: any) {
    return this.paymentsService.handleChapaWebhook(payload);
  }
}
