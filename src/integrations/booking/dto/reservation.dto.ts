export type ReservationStatus = 'NEW' | 'MODIFIED' | 'CANCELLED' | 'NO_SHOW';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReservationDTO {
  @ApiProperty({ example: 'BOOKING_COM' })
  source: 'BOOKING_COM';

  @ApiProperty({ example: '32498123' })
  bookingId: string;

  @ApiProperty({
    example: 'NEW',
    enum: ['NEW', 'MODIFIED', 'CANCELLED', 'NO_SHOW'],
  })
  status: 'NEW' | 'MODIFIED' | 'CANCELLED' | 'NO_SHOW';

  @ApiProperty({ example: 'uuid-of-hotel' })
  hotelId: string;

  @ApiProperty({ example: '2025-09-12' })
  checkIn: string;

  @ApiProperty({ example: '2025-09-14' })
  checkOut: string;

  @ApiProperty({ example: 'Ali Gulmaliyev' })
  guestName: string;

  @ApiProperty({ example: 2 })
  adults: number;

  @ApiProperty({ example: 1 })
  children: number;

  @ApiProperty({ example: 250.0, required: false })
  totalAmount?: number;

  @ApiProperty({ example: 'EUR', required: false })
  currency?: string;

  @ApiProperty({ example: 'DLX:BAR', required: false })
  roomExternalId?: string;

  @ApiPropertyOptional({
    description: 'Raw Booking.com XML-in parse olunmuş obyekti',
    type: Object,
    additionalProperties: true, 
    example: {
      UniqueID: { '@ID': '32498123', '@Type': '14' },
      RoomStays: {
        RoomStay: [
          {
            TimeSpan: { '@Start': '2025-09-12', '@End': '2025-09-14' },
            Total: { '@AmountAfterTax': '250.00', '@CurrencyCode': 'EUR' },
          },
        ],
      },
    },
  })
  raw?: Record<string, any>;
}
