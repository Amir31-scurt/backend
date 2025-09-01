import { IsOptional, IsString } from 'class-validator';

export class GenerateAiDto {
  @IsOptional()
  @IsString()
  prompt?: string;

  @IsOptional()
  @IsString()
  style?: string;
}
