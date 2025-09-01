// create-measurement.dto.ts
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateMeasurementDto {
  @IsString() label?: string;
  @IsNumber() height: number;
  @IsNumber() chest: number;
  @IsNumber() waist: number;
  @IsNumber() hips?: number;
  @IsNumber() shoulder: number;
  @IsNumber() sleeve: number;
  @IsNumber() @IsOptional() neck?: number;
} 