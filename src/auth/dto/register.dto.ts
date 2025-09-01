import { IsEmail, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { Gender, Role } from '../../users/dto/create-user.dto';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsEnum(Gender)
  gender?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
