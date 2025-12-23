import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreateCustomerDto {
  @ApiProperty({ example: 'AZE12345678', required: false })
  @IsOptional()
  @IsString()
  @Expose()
  finCode?: string;

  @ApiProperty({ example: 'Elvin' })
  @IsString()
  @Expose()
  firstName: string;

  @ApiProperty({ example: 'Aliyev' })
  @IsString()
  @Expose()
  lastName: string;

  @ApiProperty({ example: 'Rasim', required: false })
  @IsOptional()
  @IsString()
  @Expose()
  fatherName?: string;

  @ApiProperty({ example: '+994501234567', required: false })
  @IsOptional()
  @IsString()
  @Expose()
  phone?: string;
}
