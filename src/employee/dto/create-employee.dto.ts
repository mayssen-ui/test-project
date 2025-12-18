import { IsDateString, IsNumber, Min } from 'class-validator';

export class CreateEmployeeDto {
  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;

  @IsNumber()
  @Min(0)
  hourlyRate: number;
}


