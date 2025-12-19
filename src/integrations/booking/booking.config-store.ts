// src/integrations/booking/booking.config-store.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HotelChannelConfig } from './entities/hotel-channel-config.entity';
import { UpsertBookingConfigDto } from './dto/upsert-config.dto';

@Injectable()
export class BookingConfigStore {
  constructor(
    @InjectRepository(HotelChannelConfig)
    private readonly bookingChannelRepository: Repository<HotelChannelConfig>,
  ) {}

  async upsert(hotelId: number, dto: UpsertBookingConfigDto) {
    const existing = await this.bookingChannelRepository.findOne({
      where: { hotelId, source: 'BOOKING_COM' },
    });

    const entity = this.bookingChannelRepository.create({
      id: existing?.id, // update üçün id saxla
      hotelId,
      source: 'BOOKING_COM',
      bookingPropertyId: dto.bookingPropertyId,
      reservationsUrl: dto.reservationsUrl,
      partnerId: dto.partnerId ?? null,
      username: dto.username ?? null,
      password: dto.password ?? null,
      apiToken: dto.apiToken ?? null,
      enabled: dto.enabled ?? existing?.enabled ?? true,
    });

    return this.bookingChannelRepository.save(entity);
  }

  /** enabled config (secrets ilə) – GET üçün */
  async getEnabled(hotelId: string): Promise<HotelChannelConfig | null> {
    const row = await this.bookingChannelRepository
      .createQueryBuilder('c')
      .where('c.hotelId = :hotelId AND c.source = :src AND c.enabled = true', {
        hotelId,
        src: 'BOOKING_COM',
      })
      .addSelect(['c.username', 'c.password', 'c.apiToken']) // select:false olanları əlavə et
      .getOne();
    return row ?? null;
  }

  /** not found atmaq istəyirsənsə */
  async requireEnabled(hotelId: string): Promise<HotelChannelConfig> {
    const bookingChannelConfig = await this.getEnabled(hotelId);
    if (!bookingChannelConfig)
      throw new NotFoundException(
        'Booking.com bu otel üçün konfiq edilməyib və ya deaktivdir',
      );
    return bookingChannelConfig;
  }

  async getSanitized(hotelId: number) {
    const row = await this.bookingChannelRepository.findOne({
      where: { hotelId, source: 'BOOKING_COM' },
    });
    if (!row) {
      throw new NotFoundException('Booking config tapılmadı');
    }

    return {
      hotelId: row.hotelId,
      bookingPropertyId: row.bookingPropertyId,
      reservationsUrl: row.reservationsUrl,
      partnerId: row.partnerId,
      username: row?.username,
      password: row?.password,
      apiToken: row?.apiToken,
      enabled: row.enabled,
      updatedAt: row.updatedAt,
    };
  }
}
