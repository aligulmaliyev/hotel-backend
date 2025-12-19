import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { BookingConfigStore } from './booking.config-store';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HotelChannelConfig } from './entities/hotel-channel-config.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HotelChannelConfig])],
  controllers: [BookingController],
  providers: [BookingService, BookingConfigStore],
  exports: [BookingService],
})
export class BookingIntegrationModule {}
