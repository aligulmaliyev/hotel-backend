import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { CustomerResponseDto } from 'src/customers/dto/customer-response.dto';
import { RoomShortResponseDto } from './room-short-response.dto';

export class RoomUsageResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'hour', enum: ['hour', 'day'] })
  @Expose()
  durationType: 'hour' | 'day';

  @ApiProperty({ example: '2025-12-21T14:00:00Z' })
  @Expose()
  startTime?: string;

  @ApiProperty({
    example: '2025-12-23T12:00:00Z',
    required: false,
  })
  @Expose()
  endTime?: string;

  @ApiProperty({ example: 3 })
  @Expose()
  duration: number;

  @ApiProperty({ example: 30 })
  @Expose()
  roomPrice: number;

  @ApiProperty({ example: 5 })
  @Expose()
  discount: number;

  @ApiProperty({ example: 85 })
  @Expose()
  totalPrice: number;

  @ApiProperty({ description: 'Date of creation' })
  @Expose()
  createdAt: Date;

  @ApiProperty({ description: 'Payment type', example: 'CASH' })
  @Expose()
  paymentType: string;

  @ApiProperty({ description: 'Date of payment' })
  @Expose()
  paidAt: Date;

  @ApiProperty({ type: CustomerResponseDto })
  @Type(() => CustomerResponseDto)
  @Expose()
  customer: CustomerResponseDto;

  @ApiProperty({ type: RoomShortResponseDto })
  @Type(() => RoomShortResponseDto)
  @Expose()
  room: RoomShortResponseDto;

  @ApiProperty({ example: true })
  @Expose()
  isReservation: boolean;

  @ApiProperty({ example: false })
  @Expose()
  isClosed: boolean;

  @ApiProperty()
  @Expose()
  source: string;

  @ApiProperty()
  @Expose()
  additionalDiscount: number;
}
