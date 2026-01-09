import { IsOptional, IsEmail, IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateClientDto {
  @IsOptional()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  phone?: string;

  @IsOptional()
  address?: string;

  @IsNumber()
  sectorId: number;
}
