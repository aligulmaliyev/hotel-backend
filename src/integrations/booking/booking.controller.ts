import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiOkResponse,
} from '@nestjs/swagger';
import { ReservationDTO } from './dto/reservation.dto';
import { UpsertBookingConfigDto } from './dto/upsert-config.dto';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingConfigResponseDto } from './dto/booking-config-response.dto';

@ApiTags('Booking')
@ApiBearerAuth()
@Controller('hotels/:hotelId/integrations/booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @ApiOperation({ summary: 'Get Booking config (sanitized)' })
  @ApiParam({ name: 'hotelId', example: 'e6b5b1ec-...' })
  @ApiOkResponse({ type: BookingConfigResponseDto })
  @Get('config')
  async getConfig(
    @Param('hotelId', ParseIntPipe) hotelId: number,
  ): Promise<BookingConfigResponseDto> {
    return this.bookingService.getConfig(hotelId) as any;
  }

  @ApiOperation({ summary: 'Create/Update Booking config' })
  @ApiParam({ name: 'hotelId', example: 'e6b5b1ec-...' })
  @ApiResponse({ status: 201, description: 'Config saved' })
  @HttpCode(HttpStatus.CREATED)
  @Post('config')
  async upsertConfig(
    @Param('hotelId', ParseIntPipe) hotelId: number,
    @Body() body: UpsertBookingConfigDto,
  ) {
    await this.bookingService.upsertConfig(hotelId, body);
    return { ok: true };
  }

  @ApiOperation({ summary: 'Get reservations from Booking.com (read-only)' })
  @ApiParam({ name: 'hotelId', example: 'e6b5b1ec-...' })
  @ApiOkResponse({ type: [ReservationDTO] })
  @Get('reservations')
  async listReservations(
    @Param('hotelId') hotelId: string,
  ): Promise<ReservationDTO[]> {
    return this.bookingService.getReservations(hotelId);
  }
}
