import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class RoomShortResponseDto {
  @ApiProperty({ example: 3 })
  @Expose()
  id: number;

  @ApiProperty({ example: 101 })
  @Expose()
  number: number;

  @ApiProperty({ example: 1 })
  @Expose()
  floor: number;

  @ApiProperty({ example: 'available', enum: ['available', 'occupied', 'reserved', 'cleaning', 'maintenance'] })
  @Expose()
  availability: string;

  @ApiProperty({ example: 30 })
  @Expose()
  price: number;
}
