import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoomUsageService } from './room-usage.service';
import { RoomUsageController } from './room-usage.controller';
import { RoomUsage } from './entities/room-usage.entity';
import { Customer } from 'src/customers/entities/customer.entity';
import { Room } from 'src/room/entities/room.entity';
import { Order } from 'src/order/entities/order.entity';
import { OrderItem } from 'src/order/entities/order-item.entity';
import { OrderModule } from 'src/order/order.module';
import { RoomUsageExtra } from './entities/room-usage-extra.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      RoomUsage,
      RoomUsageExtra,
      Customer,
      Room,
      Order,
    ]),
    OrderModule,
  ],
  controllers: [RoomUsageController],
  providers: [RoomUsageService],
  exports: [RoomUsageService],
})
export class RoomUsageModule {}
