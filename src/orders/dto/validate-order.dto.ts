import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class ValidateOrderDto {
  @IsBoolean()
  isValid: boolean;

  @IsOptional()
  @IsString()
  feedback?: string;
}
