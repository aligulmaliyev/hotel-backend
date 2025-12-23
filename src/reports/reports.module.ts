// src/reports/reports.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ReportService } from './reports.service';
import { ReportController } from './reports.controller';

import { Order } from 'src/order/entities/order.entity';
import { OrderItem } from 'src/order/entities/order-item.entity';
import { Room } from 'src/room/entities/room.entity';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';
import { RoomUsageExtra } from 'src/room-usage/entities/room-usage-extra.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Order,
      OrderItem,
      Room,
      RoomUsage,
      RoomUsageExtra,
    ]),
  ],
  controllers: [ReportController],
  providers: [ReportService],
  exports: [ReportService],
})
export class ReportsModule {}
