import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsIn,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';
import { Statuses } from 'src/common/enums/status.enum';

export class CreateHotelDto {
  @ApiProperty({ example: 'Hilton Baku' })
  @Expose()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Hilton Worldwide Holdings Inc.', required: false })
  @Expose()
  @IsOptional()
  @IsString()
  legalName?: string;

  @ApiProperty({ example: 'Azerbaijan' })
  @Expose()
  @IsString()
  country: string;

  @ApiProperty({ example: 'Baku' })
  @Expose()
  @IsString()
  city: string;

  @ApiProperty({ example: 'Azadliq prospekti 1', required: false })
  @Expose()
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ example: '+994501234567', required: false })
  @Expose()
  @IsOptional()
  @IsPhoneNumber()
  phone?: string;

  @ApiProperty({ example: 'info@example.com', required: false })
  @Expose()
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: false, required: false })
  @Expose()
  @IsOptional()
  isOrderable?: boolean;
}
