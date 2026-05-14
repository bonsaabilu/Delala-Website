import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
export declare class AppointmentsController {
    private readonly appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    create(dto: CreateAppointmentDto): Promise<{
        id: string;
        createdAt: Date;
        status: string;
        updatedAt: Date;
        scheduledAt: Date;
        applicationId: string;
        notes: string | null;
    }>;
    getForApplication(applicationId: string): Promise<{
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
