import { IsInt } from 'class-validator';

export class SelectModelDto {
  @IsInt()
  modelId: number;
}
