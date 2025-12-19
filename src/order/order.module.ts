import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Room } from 'src/room/entities/room.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { HotelModule } from 'src/hotel/hotel.module';
import { RoomModule } from 'src/room/room.module';
import { Product } from 'src/product/entities/product.entity';
import { ProductModule } from 'src/product/product.module';
import { Addon } from 'src/product/entities/addon.entity';
import { Size } from 'src/product/entities/size.entity';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem, Room, Hotel, Product, Addon,Size, RoomUsage]),
    HotelModule,
    RoomModule,
    ProductModule,
  ],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrderModule {}
