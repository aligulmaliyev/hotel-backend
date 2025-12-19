import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { RoomListResponseDto } from './room-list-item.dto';

export class RoomResponseDto extends RoomListResponseDto {
  @ApiProperty()
  @Expose()
  size: number;

  @ApiProperty({ required: false })
  @Expose()
  description?: string;

  @ApiProperty({ type: [String], default: [] })
  @Expose()
  amenities: string[];

  @ApiProperty()
  @Expose()
  createdAt: string;

  @ApiProperty()
  @Expose()
  updatedAt: string;
}
