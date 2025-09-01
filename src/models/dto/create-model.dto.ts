// create-model.dto.ts
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateModelDto {
  @IsString() name: string;
  @IsString() imageUrl: string;
  @IsOptional() @IsString() description?: string;
  @IsString() category: string;
  @IsNumber() price: number;
}
