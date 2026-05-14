import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateSubscriptionDto {
  @IsOptional()
  @IsString()
  companyId?: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  status?: string;
}
