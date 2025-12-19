import { Module } from '@nestjs/common';
import { QRCodeService } from './qr-code.service';
import { QRCodeController } from './qr-code.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QRCode } from './entities/qr-code.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { HotelModule } from 'src/hotel/hotel.module';
import { RoomModule } from 'src/room/room.module';
import { Room } from 'src/room/entities/room.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([QRCode, Hotel, Room]),
    HotelModule,
    RoomModule,
  ],
  controllers: [QRCodeController],
  providers: [QRCodeService],
  exports: [QRCodeService],
})
export class QRCodeModule {}
