import { IsDateString, IsNumber } from 'class-validator';

export class CreateVisitDto {
  @IsNumber()
  clientId: number;

  @IsNumber()
  addressId: number;

  @IsDateString()
  visitDate: Date;
}
