import { Body, Controller, Get, Param, Post, UseGuards, Request, BadRequestException } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('messages')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @Roles('USER', 'COMPANY')
  async create(@Request() req, @Body() dto: CreateMessageDto) {
    try {
      if (req.user.role === 'USER') {
        return this.messagesService.createForUser(req.user.userId, dto);
      }
      if (req.user.role === 'COMPANY') {
        return this.messagesService.createForCompany(req.user.userId, dto);
      }
      throw new BadRequestException('Unsupported role for messaging');
    } catch (e: any) {
      throw new BadRequestException(e.message);
    }
  }

  @Get('application/:applicationId')
  async getForApplication(@Param('applicationId') applicationId: string) {
    return this.messagesService.findByApplication(applicationId);
  }
}

