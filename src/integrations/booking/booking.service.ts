import { Injectable } from '@nestjs/common';
import axios, { AxiosRequestConfig } from 'axios';
import { BookingConfigStore } from './booking.config-store';
import { xmlParser } from './xml/xml.parser';
import { transformOtaHotelResNotif } from './transformers/booking.transformer';
import { UpsertBookingConfigDto } from './dto/upsert-config.dto';
import { Agent as HttpsAgent } from 'https';

@Injectable()
export class BookingService {
  constructor(private readonly configStore: BookingConfigStore) {}

  async getConfig(hotelId: number) {
    return this.configStore.getSanitized(hotelId);
  }

  async upsertConfig(hotelId: number, dto: UpsertBookingConfigDto) {
    return this.configStore.upsert(hotelId, {
      bookingPropertyId: dto.bookingPropertyId,
      reservationsUrl: dto.reservationsUrl,
      partnerId: dto.partnerId,
      username: dto.username,
      password: dto.password,
      apiToken: dto.apiToken,
      enabled: dto.enabled ?? true,
    });
  }

  async getReservations(hotelId: string) {
    const cfg = await this.configStore.requireEnabled(hotelId);
    const reqCfg: AxiosRequestConfig = {
      headers: { Accept: 'application/xml' },
      timeout: 15_000,
      auth:
        cfg.username && cfg.password
          ? { username: cfg.username, password: cfg.password }
          : undefined,
    };
    if (cfg.apiToken)
      (reqCfg.headers as any)['Authorization'] = `Bearer ${cfg.apiToken}`;

    if (process.env.MODE === 'DEV') {
      reqCfg.httpsAgent = new HttpsAgent({ rejectUnauthorized: false });
    }
    const url = cfg.reservationsUrl.includes('{propertyId}')
      ? cfg.reservationsUrl.replace('{propertyId}', cfg.bookingPropertyId)
      : cfg.reservationsUrl;

    const res = await axios.get(url, reqCfg);

    const obj = xmlParser.parse(res.data as string);
    return transformOtaHotelResNotif(obj, hotelId); 
  }
}
