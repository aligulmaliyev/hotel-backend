import { Hotel } from 'src/hotel/entities/hotel.entity';
import { Room } from 'src/room/entities/room.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderItem } from './order-item.entity';
import { OrderStatus } from 'src/common/enums/order-status';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';
import { PaymentType } from 'src/common/enums/payment-type.enum';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  orderNumber: string;

  @ManyToOne(() => Room, (room) => room.orders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'roomId' })
  room: Room;

  @ManyToOne(() => Hotel, (hotel) => hotel.orders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hotelId' })
  hotel: Hotel;

  @OneToMany(() => OrderItem, (item) => item.order, {
    cascade: true,
  })
  items: OrderItem[];

  @Column()
  hotelId: number;

  @Column()
  roomId: number;

  @ManyToOne(() => RoomUsage, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'roomUsageId' })
  roomUsage?: RoomUsage;

  @Column({ nullable: true })
  roomUsageId?: number;

  @Column({
    type: 'enum',
    enum: PaymentType,
    nullable: true,
  })
  paymentType?: PaymentType;

  @Column({ type: 'timestamptz', nullable: true })
  paidAt?: Date;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @OneToMany(() => Assignment, (assignment) => assignment.order, {
    nullable: true,
  })
  assignments: Assignment[];

  @Column({ nullable: true })
  totalPrice: number;

  @CreateDateColumn()
  createdAt: Date;
}
