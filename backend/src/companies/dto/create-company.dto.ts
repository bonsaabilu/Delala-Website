import { IsEmail, IsString, IsArray, ArrayNotEmpty, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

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
    @Type(() => String)
    countriesSupported: string[];

    // Files handled via Multipart/FormData
    licenseDocument: any;
    registrationDocument?: any;
}