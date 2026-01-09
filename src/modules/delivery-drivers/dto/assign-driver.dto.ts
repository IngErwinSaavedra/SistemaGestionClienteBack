import { IsNumber } from 'class-validator';

export class AssignDriverDto {
  @IsNumber()
  orderId: number;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;
}
