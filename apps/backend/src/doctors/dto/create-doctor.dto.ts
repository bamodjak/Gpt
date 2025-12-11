import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsArray, IsUUID } from 'class-validator';

export class CreateDoctorDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  bio?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  qualifications?: string;

  @ApiProperty()
  @IsNumber()
  experience: number;

  @ApiProperty()
  @IsNumber()
  consultationFee: number;

  @ApiProperty()
  @IsUUID()
  cityId: string;

  @ApiProperty({ required: false, type: [String] })
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  specialtyIds?: string[];
}
