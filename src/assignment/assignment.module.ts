import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentService } from './assignment.service';
import { AssignmentController } from './assignment.controller';
import { Assignment } from './entities/assignment.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { Room } from 'src/room/entities/room.entity';
import { RoomModule } from 'src/room/room.module';
import { HotelModule } from 'src/hotel/hotel.module';
import { Order } from 'src/order/entities/order.entity';
import { OrderModule } from 'src/order/order.module';
import { User } from 'src/user/entities/user.entity';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';
import { UserModule } from 'src/user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Assignment, RoomUsage, Hotel, Room, User, Order]),
    UserModule,
    RoomModule,
    HotelModule,
    OrderModule,
  ],
  providers: [AssignmentService],
  controllers: [AssignmentController],
  exports: [AssignmentService],
})
export class AssignmentModule {}
