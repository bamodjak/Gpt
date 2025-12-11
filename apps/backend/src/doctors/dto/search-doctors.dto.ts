import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class SearchDoctorsDto {
  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  cityId?: string;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  specialtyId?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @IsOptional()
  minRating?: number;

  @ApiProperty({ required: false, default: 0 })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @IsOptional()
  skip?: number;

  @ApiProperty({ required: false, default: 10 })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  take?: number;
}
