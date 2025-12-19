import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BookingConfigResponseDto {
  @ApiProperty()
  hotelId: string;

  @ApiProperty()
  bookingPropertyId: string;

  @ApiProperty()
  reservationsUrl: string;

  @ApiPropertyOptional()
  partnerId?: string | null;

  @ApiProperty({ example: false })
  hasUsername: boolean;

  @ApiProperty({ example: false })
  hasPassword: boolean;

  @ApiProperty({ example: false })
  hasApiToken: boolean;

  @ApiProperty()
  enabled: boolean;

  @ApiProperty()
  updatedAt: Date;
}
