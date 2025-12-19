import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { Room } from 'src/room/entities/room.entity';

export class QRCodeResponseDto {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-1234567890ef' })
  @Expose()
  id: string;

  @ApiProperty({ example: 1 })
  @Expose()
  roomId: number;

  @ApiProperty({ example: 1 })
  @Expose()
  hotelId: number;

  @ApiProperty({ example: "Hilton" })
  @Expose()
  hotelName: string;

  @ApiProperty({ example: '2025-08-04T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2025-08-04T10:05:00.000Z' })
  updatedAt: Date;

  @ApiProperty({ example: true })
  @Expose()
  isOrderable: boolean;
}
