import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { AdminModule } from './admin/admin.module';
import { PrismaModule } from './prisma/prisma.module';
import { ApplicationsModule } from './applications/applications.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { TestimonialsModule } from './testimonials/testimonials.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { PaymentsModule } from './payments/payments.module';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [
    UserModule,
    AuthModule,
    CompaniesModule,
    AdminModule,
    PrismaModule,
    ApplicationsModule,
    AppointmentsModule,
    TestimonialsModule,
    SubscriptionsModule,
    PaymentsModule,
    MessagesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
