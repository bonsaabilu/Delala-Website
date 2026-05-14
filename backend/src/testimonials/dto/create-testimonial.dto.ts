import { IsString, IsInt, Min, Max, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTestimonialDto {
  @IsString()
  @IsNotEmpty()
  companyId: string;

  @IsString()
  @IsOptional()
  applicationId?: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  comment: string;
}
