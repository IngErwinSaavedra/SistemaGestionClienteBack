// src/modules/addresses/dto/create-address.dto.ts
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateAddressDto {
  @IsNotEmpty()
  @IsString()
  street: string; // "Los Alerces" | "Las Gaviotas Poste 28 1/2"

  @IsOptional()
  @IsString()
  number?: string; // "203"

  @IsOptional()
  @IsString()
  sector?: string; // "Casa azul", "Poste 28 1/2"

  @IsOptional()
  @IsString()
  reference?: string;

  @IsNotEmpty()
  @IsNumber()
  regionId: number;

  @IsNotEmpty()
  @IsNumber()
  provinciaId: number;

  @IsNotEmpty()
  @IsNumber()
  comunaId: number;

  @IsOptional()
  lat?: number;

  @IsOptional()
  lng?: number;

  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;
}
