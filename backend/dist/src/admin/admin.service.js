"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const resend_1 = require("resend");
let AdminService = class AdminService {
    prisma;
    resend;
    constructor(prisma) {
        this.prisma = prisma;
        this.resend = new resend_1.Resend(process.env.RESEND_API_KEY);
    }
    async approveCompany(companyId) {
        const updated = await this.prisma.company.update({
            where: { id: companyId },
            data: { status: 'APPROVED', approvedAt: new Date() },
        });
        try {
            if (process.env.RESEND_API_KEY) {
                const { data, error } = await this.resend.emails.send({
                    from: 'Fenet Delala <onboarding@resend.dev>',
                    to: updated.email,
                    subject: 'Fenet Delala - Registration Approved!',
                    text: `Hello ${updated.companyName},\n\nYour registration with Fenet Delala has been APPROVED!\nYou can now log in to your dashboard to post opportunities and create promotions.\n\nBest,\nAdmin Team`,
                });
                if (error) {
                    console.error('Resend API Error (Approval):', error);
                }
                else {
                    console.log('Approval email sent via Resend to', updated.email, data);
                }
            }
            else {
                console.log('RESEND_API_KEY not found. Skipping email sending.');
            }
        }
        catch (e) {
            console.error('Failed to send approval email via Resend:', e);
        }
        return updated;
    }
    async rejectCompany(companyId) {
        const updated = await this.prisma.company.update({
            where: { id: companyId },
            data: { status: 'REJECTED' },
        });
        try {
            if (process.env.RESEND_API_KEY) {
                const { data, error } = await this.resend.emails.send({
                    from: 'Fenet Delala <onboarding@resend.dev>',
                    to: updated.email,
                    subject: 'Fenet Delala - Registration Rejected',
                    text: `Hello ${updated.companyName},\n\nUnfortunately, your registration with Fenet Delala has been REJECTED. Please contact support if you believe this is a mistake or need more clarification.\n\nBest,\nAdmin Team`,
                });
                if (error) {
                    console.error('Resend API Error (Rejection):', error);
                }
                else {
                    console.log('Rejection email sent via Resend to', updated.email, data);
                }
            }
            else {
                console.log('RESEND_API_KEY not found. Skipping email sending.');
            }
        }
        catch (e) {
            console.error('Failed to send rejection email via Resend:', e);
        }
        return updated;
    }
    async getPendingCompanies() {
        return this.prisma.company.findMany({
            where: { status: 'PENDING' },
        });
    }
    async getApprovedCompanies() {
        return this.prisma.company.findMany({
            where: { status: 'APPROVED' },
            orderBy: { approvedAt: 'desc' },
        });
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AdminService);
//# sourceMappingURL=admin.service.js.map