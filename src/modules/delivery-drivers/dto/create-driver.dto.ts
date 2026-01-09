import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DriverStatus } from '../entities/delivery_driver.entity';

export class CreateDriverDto {
  @IsNotEmpty()
  @IsString()
  full_name: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  vehicle_type: string;

  @IsOptional()
  @IsEnum(DriverStatus)
  status?: DriverStatus;
}
