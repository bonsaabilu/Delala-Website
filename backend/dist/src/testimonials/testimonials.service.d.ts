import { PrismaService } from '../prisma/prisma.service';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
export declare class TestimonialsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateTestimonialDto): Promise<{
        id: string;
        createdAt: Date;
        companyId: string;
        userId: string | null;
        applicationId: string | null;
        rating: number;
        comment: string;
    }>;
    findByCompany(companyId: string): Promise<({
        user: {
            id: string;
            email: string;
            password: string;
            role: string;
            createdAt: Date;
            fullName: string;
            phone: string;
            hasPassport: boolean;
            isEmailVerified: boolean;
            emailVerificationToken: string | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        companyId: string;
        userId: string | null;
        applicationId: string | null;
        rating: number;
        comment: string;
    })[]>;
    findByUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        companyId: string;
        userId: string | null;
        applicationId: string | null;
        rating: number;
        comment: string;
    }[]>;
}
