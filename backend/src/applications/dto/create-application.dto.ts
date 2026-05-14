import { IsString, IsBoolean, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateApplicationDto {
  @IsOptional()
  @IsString()
  companyId?: string;

  @IsString()
  @IsNotEmpty()
  destination: string;

  @IsBoolean()
  hasPassport: boolean;

  @IsString()
  type: string; // WORK or STUDY

  @IsString()
  fullName: string;
  @IsString()
  email: string;
  @IsString()
  phone: string;
}
