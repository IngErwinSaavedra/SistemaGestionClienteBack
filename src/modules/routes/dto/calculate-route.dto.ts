import { IsNumber } from 'class-validator';

export class CalculateRouteDto {
  @IsNumber()
  originLat: number;

  @IsNumber()
  originLng: number;

  @IsNumber()
  destinationLat: number;

  @IsNumber()
  destinationLng: number;
}
