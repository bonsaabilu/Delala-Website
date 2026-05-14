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
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MessagesService = class MessagesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createForUser(userId, dto) {
        const application = await this.prisma.application.findUnique({
            where: { id: dto.applicationId },
            select: { id: true, userId: true, companyId: true },
        });
        if (!application) {
            throw new common_1.NotFoundException('Application not found');
        }
        if (application.userId !== userId) {
            throw new common_1.ForbiddenException('You can only message on your own applications');
        }
        return this.prisma.message.create({
            data: {
                applicationId: application.id,
                senderRole: 'USER',
                senderUserId: userId,
                content: dto.content,
            },
        });
    }
    async createForCompany(companyId, dto) {
        const application = await this.prisma.application.findUnique({
            where: { id: dto.applicationId },
            select: { id: true, userId: true, companyId: true },
        });
        if (!application) {
            throw new common_1.NotFoundException('Application not found');
        }
        if (application.companyId !== companyId) {
            throw new common_1.ForbiddenException('You can only message on applications assigned to your company');
        }
        return this.prisma.message.create({
            data: {
                applicationId: application.id,
                senderRole: 'COMPANY',
                senderCompanyId: companyId,
                content: dto.content,
            },
        });
    }
    async findByApplication(applicationId) {
        return this.prisma.message.findMany({
            where: { applicationId },
            orderBy: { createdAt: 'asc' },
        });
    }
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessagesService);
//# sourceMappingURL=messages.service.js.map