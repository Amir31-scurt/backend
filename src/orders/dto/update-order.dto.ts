import { IsOptional, IsEnum, IsString, IsInt } from 'class-validator';

export enum OrderStatus {
  VALIDATION_PENDING = 'VALIDATION_PENDING',
  VALIDATED = 'VALIDATED',
  MODEL_SELECTED = 'MODEL_SELECTED',
  AI_GENERATED = 'AI_GENERATED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class UpdateOrderDto {
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsOptional()
  @IsInt()
  modelId?: number;

  @IsOptional()
  @IsString()
  aiGeneratedImageUrl?: string;

  @IsOptional()
  @IsString()
  previewImageUrl?: string;
}
