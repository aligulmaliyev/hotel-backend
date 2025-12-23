import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class RoomUsageExtraResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Broken TV' })
  @Expose()
  title: string;

  @ApiProperty({ example: 'Remote control damaged', required: false })
  @Expose()
  description?: string;

  @ApiProperty({ example: 50 })
  @Expose()
  price: number;

  @ApiProperty({ example: true })
  @Expose()
  isDamage: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
