import { IsEmail, IsString, IsArray, ArrayNotEmpty, MinLength, IsOptional } from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class CreateCompanyDto {
    @IsString()
    companyName: string;

    @IsEmail()
    email: string;

    @IsString()
    phone: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsArray()
    @ArrayNotEmpty()
    @Transform(({ value }) => {
        if (typeof value === 'string') {
            return value.split(',').map(s => s.trim()).filter(Boolean);
        }
        if (Array.isArray(value)) {
            return value;
        }
        return [];
    })
    countriesSupported: string[];

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    logoUrl?: string;

    @IsOptional()
    @IsString()
    videoUrl?: string;

    @IsOptional()
    licenseDocument?: any;

    @IsOptional()
    registrationDocument?: any;
}