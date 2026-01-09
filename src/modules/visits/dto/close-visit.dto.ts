import { IsEnum, IsOptional, IsString } from 'class-validator';
import { VisitStatus } from '../entities/visit.entity';

export class CloseVisitDto {
  @IsEnum(VisitStatus)
  status: VisitStatus;

  @IsOptional()
  @IsString()
  comment?: string;
}
