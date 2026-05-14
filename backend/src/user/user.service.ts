import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { createClient } from '@supabase/supabase-js';
import { extname } from 'path';

@Injectable()
export class UserService {
  private supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string);

  constructor(private prisma: PrismaService) {
    if (!process.env.SUPABASE_URL) {
      require('dotenv').config();
      this.supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string);
    }
  }

  private async uploadToSupabase(file: Express.Multer.File, bucket: string): Promise<string> {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileName = `profiles/${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`;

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

  async create(createUserDto: CreateUserDto) {
    return this.prisma.user.create({ data: createUserDto });
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async update(id: string, updateUserDto: UpdateUserDto, file?: Express.Multer.File) {
    let profilePictureUrl;

    if (file) {
      profilePictureUrl = await this.uploadToSupabase(file, 'documents');
    }

    // Convert booleans if necessary from string Formats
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

  async remove(id: string) {
    return this.prisma.user.delete({ where: { id } });
  }
}
