import { TestimonialsService } from './testimonials.service';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
export declare class TestimonialsController {
    private readonly testimonialsService;
    constructor(testimonialsService: TestimonialsService);
    create(req: any, dto: CreateTestimonialDto): Promise<{
        id: string;
        createdAt: Date;
        companyId: string;
        userId: string | null;
        applicationId: string | null;
        rating: number;
        comment: string;
    }>;
    getForCompany(companyId: string): Promise<({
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
    getForUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        companyId: string;
        userId: string | null;
        applicationId: string | null;
        rating: number;
        comment: string;
    }[]>;
}
