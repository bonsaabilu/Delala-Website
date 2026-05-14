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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const supabase_js_1 = require("@supabase/supabase-js");
const path_1 = require("path");
let UserService = class UserService {
    prisma;
    supabase = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
    constructor(prisma) {
        this.prisma = prisma;
        if (!process.env.SUPABASE_URL) {
            require('dotenv').config();
            this.supabase = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
        }
    }
    async uploadToSupabase(file, bucket) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const fileName = `profiles/${file.fieldname}-${uniqueSuffix}${(0, path_1.extname)(file.originalname)}`;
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
    async create(createUserDto) {
        return this.prisma.user.create({ data: createUserDto });
    }
    async findAll() {
        return this.prisma.user.findMany();
    }
    async findOne(id) {
        return this.prisma.user.findUnique({ where: { id } });
    }
    async update(id, updateUserDto, file) {
        let profilePictureUrl;
        if (file) {
            profilePictureUrl = await this.uploadToSupabase(file, 'documents');
        }
        if (typeof updateUserDto.hasPassport === 'string') {
            updateUserDto.hasPassport = updateUserDto.hasPassport === 'true';
        }
        return this.prisma.user.update({
            where: { id },
            data: {
                ...updateUserDto,
                ...(profilePictureUrl && { profilePicture: profilePictureUrl }),
            },
        });
    }
    async remove(id) {
        return this.prisma.user.delete({ where: { id } });
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UserService);
//# sourceMappingURL=user.service.js.map