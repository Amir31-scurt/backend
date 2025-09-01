import { IsInt, IsOptional } from "class-validator";

export class CreateOrderDto {
  @IsInt() measurementId: number;
  @IsOptional() @IsInt() modelId?: number;
}
