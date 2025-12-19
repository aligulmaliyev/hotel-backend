import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpsertBookingConfigDto {
  @ApiProperty({
    example: '1234567',
    description: 'Booking.com Property ID (otel ID)',
  })
  @IsString()
  bookingPropertyId!: string;

  @ApiProperty({
    example: 'https://provider.com/OTA_HotelResNotif?hotel_id={propertyId}',
  })
  @IsString()
  reservationsUrl!: string;

  @ApiPropertyOptional({ example: 'YOUR_PARTNER_ID' })
  @IsOptional()
  @IsString()
  partnerId?: string;

  @ApiPropertyOptional({ example: 'api-user' })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({ example: 'secret' })
  @IsOptional()
  @IsString()
  password?: string;

  @ApiPropertyOptional({ example: 'token123' })
  @IsOptional()
  @IsString()
  apiToken?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
