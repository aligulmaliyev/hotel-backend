import { Hotel } from 'src/hotel/entities/hotel.entity';
import { Order } from 'src/order/entities/order.entity';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';
import { Room } from 'src/room/entities/room.entity';
import { User } from 'src/user/entities/user.entity';
import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';

@Entity('assignment')
export class Assignment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  roomId: number;

  @Column()
  waiterId: number;

  @Column()
  hotelId: number;

  @Column()
  orderId: number;

  @ManyToOne(() => Room, { onDelete: 'CASCADE', eager: true, nullable: true })
  @JoinColumn({ name: 'roomId' })
  room: Room;

  @ManyToOne(() => User, { onDelete: 'CASCADE', eager: true })
  @JoinColumn({ name: 'waiterId' })
  waiter: User;

  @ManyToOne(() => RoomUsage, (usage) => usage.assignments, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'roomUsageId' })
  roomUsage: RoomUsage;

  @Column({ nullable: true })
  roomUsageId: number;


  @ManyToOne(() => Hotel, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hotelId' })
  hotel: Hotel;

  @ManyToOne(() => Order, (order) => order.assignments, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  endDate: Date;
}
