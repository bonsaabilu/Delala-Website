import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
export declare class AppointmentsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateAppointmentDto): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        updatedAt: Date;
        scheduledAt: Date;
        applicationId: string;
        notes: string | null;
    }>;
    findByApplication(applicationId: string): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        updatedAt: Date;
        scheduledAt: Date;
        applicationId: string;
        notes: string | null;
    }[]>;
    updateStatus(id: string, status: string): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        updatedAt: Date;
        scheduledAt: Date;
        applicationId: string;
        notes: string | null;
    }>;
}
