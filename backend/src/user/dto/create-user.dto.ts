import { IsEmail, IsString, IsBoolean, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString()
    fullName: string;

    @IsEmail()
    email: string;

    @IsString()
    phone: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsBoolean()
    hasPassport: boolean;
}