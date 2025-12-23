import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

import { RoomUsageResponseDto } from 'src/room-usage/dto/room-usage-response.dto';
import { OrderResponseDto } from 'src/order/dto/order-response.dto';
import { RoomUsageExtraResponseDto } from 'src/room-usage/dto/room-usage-extra-response.dto';
import { HotelResponseDto } from 'src/hotel/dto/hotel-response.dto';

export class ReceiptDto {
  @ApiProperty({ type: RoomUsageResponseDto })
  @Type(() => RoomUsageResponseDto)
  @Expose()
  roomUsage: RoomUsageResponseDto;

  @ApiProperty({ type: HotelResponseDto })
  @Type(() => HotelResponseDto)
  @Expose()
  hotel: HotelResponseDto;

  @ApiProperty({
    type: [RoomUsageExtraResponseDto],
    description: 'Əlavə xidmətlər və zədələr',
  })
  @Type(() => RoomUsageExtraResponseDto)
  @Expose()
  extras: RoomUsageExtraResponseDto[];

  @ApiProperty({ type: [OrderResponseDto] })
  @Type(() => OrderResponseDto)
  @Expose()
  orders: OrderResponseDto[];
}
