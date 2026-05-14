"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcryptjs"));
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma/prisma.service");
const supabase_js_1 = require("@supabase/supabase-js");
const path_1 = require("path");
let AuthService = class AuthService {
    prisma;
    jwtService;
    supabase = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        if (!process.env.SUPABASE_URL) {
            require('dotenv').config();
            this.supabase = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
        }
    }
    async registerUser(dto) {
        const hashed = await bcrypt.hash(dto.password, 10);
        const token = this.generateRandomToken();
        try {
            const user = await this.prisma.user.create({
                data: { ...dto, password: hashed, isEmailVerified: true },
            });
            return {
                access_token: this.generateJwt(user.id, user.role),
                role: user.role,
                user: { email: user.email, id: user.id }
            };
        }
        catch (error) {
            if (error.code === 'P2002') {
                throw new Error('Email is already registered.');
            }
            throw error;
        }
    }
    async uploadToSupabase(file, bucket) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const fileName = `${file.fieldname}-${uniqueSuffix}${(0, path_1.extname)(file.originalname)}`;
        const { data, error } = await this.supabase.storage
            .from(bucket)
            .upload(fileName, file.buffer, {
            contentType: file.mimetype,
        });
        if (error) {
            throw new Error(`Failed to upload ${file.fieldname} to Supabase: ${error.message}`);
        }
        const { data: publicUrlData } = this.supabase.storage
            .from(bucket)
            .getPublicUrl(fileName);
        return publicUrlData.publicUrl;
    }
    async registerCompany(dto, licenseFile, registrationFile) {
        const licenseUrl = await this.uploadToSupabase(licenseFile, 'documents');
        let registrationUrl = undefined;
        if (registrationFile) {
            registrationUrl = await this.uploadToSupabase(registrationFile, 'documents');
        }
        const hashed = await bcrypt.hash(dto.password, 10);
        const { licenseDocument, registrationDocument, ...restDto } = dto;
        console.log("PRISMA CREATE DATA:", {
            ...restDto,
            licenseDocument: licenseUrl,
            registrationDocument: registrationUrl,
        });
        try {
            const company = await this.prisma.company.create({
                data: {
                    ...restDto,
                    password: hashed,
                    licenseDocument: licenseUrl,
                    registrationDocument: registrationUrl,
                    status: 'PENDING',
                },
            });
            return { message: 'Company registered. Pending admin approval.' };
        }
        catch (error) {
            if (error.code === 'P2002') {
                throw new Error('Email is already registered.');
            }
            throw error;
        }
    }
    async login(email, password) {
        let account = await this.prisma.user.findUnique({ where: { email } });
        let role = 'USER';
        if (!account) {
            account = await this.prisma.company.findUnique({ where: { email } });
            if (account && account.status !== 'APPROVED') {
                throw new Error('Your company registration is pending admin approval.');
            }
            role = 'COMPANY';
        }
        if (!account) {
            account = await this.prisma.admin.findUnique({ where: { email } });
            role = 'ADMIN';
        }
        if (!account)
            throw new Error('Invalid credentials');
        const isMatch = await bcrypt.compare(password, account.password);
        if (!isMatch)
            throw new Error('Invalid credentials');
        const token = this.generateJwt(account.id, role);
        return { access_token: token, role, user: { email: account.email, id: account.id } };
    }
    generateJwt(id, role) {
        return this.jwtService.sign({ sub: id, role });
    }
    generateRandomToken() {
        return require('crypto').randomBytes(32).toString('hex');
    }
    async sendVerificationEmail(email, token) {
        if (!process.env.RESEND_API_KEY)
            return;
        const resend = new (require('resend')).Resend(process.env.RESEND_API_KEY);
        try {
            await resend.emails.send({
                from: 'Fenet Delala <onboarding@resend.dev>',
                to: email,
                subject: 'Please verify your email',
                text: `Click the link to verify your account: ${process.env.APP_URL}/verify-email?token=${token}`,
            });
        }
        catch (e) {
            console.error('verification email failed', e);
        }
    }
    async verifyEmail(token) {
        const user = await this.prisma.user.findFirst({ where: { emailVerificationToken: token } });
        if (!user)
            throw new Error('Invalid or expired token');
        await this.prisma.user.update({
            where: { id: user.id },
            data: { isEmailVerified: true, emailVerificationToken: null },
        });
        return { message: 'Email verified' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map