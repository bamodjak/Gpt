import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsUUID } from 'class-validator';

export class UpdateDoctorDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  bio?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  qualifications?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  experience?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  consultationFee?: number;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  cityId?: string;
}
