import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CancelAppointmentDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  cancelReason?: string;
}
