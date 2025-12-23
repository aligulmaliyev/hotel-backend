import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CustomerResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'AZE12345678', required: false })
  @Expose()
  finCode?: string;

  @ApiProperty({ example: 'Elvin' })
  @Expose()
  firstName: string;

  @ApiProperty({ example: 'Aliyev' })
  @Expose()
  lastName: string;

  @ApiProperty({ example: 'Rasim', required: false })
  @Expose()
  fatherName?: string;

  @ApiProperty({ example: '+994501234567', required: false })
  @Expose()
  phone?: string;

  @ApiProperty({ example: 1 })
  @Expose()
  hotelId: number;

  @ApiProperty({ example: '2025-12-20T10:00:00.000Z' })
  @Expose()
  createdAt: Date;
}
