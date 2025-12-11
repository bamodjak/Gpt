import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsString, IsOptional } from 'class-validator';

export class UpdateAppointmentDto {
  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  scheduledAt?: Date;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  reasonForVisit?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
