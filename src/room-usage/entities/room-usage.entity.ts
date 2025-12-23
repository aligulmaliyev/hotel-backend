import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Room } from 'src/room/entities/room.entity';
import { Customer } from 'src/customers/entities/customer.entity';
import { RoomUsageType } from 'src/common/enums/room-usage-type.enum';
import { RoomUsageExtra } from './room-usage-extra.entity';
import { PaymentType } from 'src/common/enums/payment-type.enum';
import { Assignment } from 'src/assignment/entities/assignment.entity';

@Entity('room_usage')
export class RoomUsage {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Room, { eager: true })
  room: Room;

  @Column()
  roomId: number;

  @ManyToOne(() => Customer, { eager: true, nullable: true })
  customer?: Customer;

  @Column({
    type: 'enum',
    enum: RoomUsageType,
    default: RoomUsageType.DAILY,
  })
  usageType: RoomUsageType;

  @OneToMany(() => RoomUsageExtra, (e) => e.roomUsage)
  extras: RoomUsageExtra[];

  @Column({ type: 'timestamptz' })
  startTime: Date;

  @Column({ type: 'timestamptz', nullable: true }) // <-
  endTime: Date | null;

  @Column()
  roomPrice: number;

  @Column({ default: 0 })
  additionalDiscount: number;

  @Column({ default: 0 })
  discount: number;

  @Column()
  totalPrice: number;

  @Column({ default: false })
  isReservation: boolean;

  @Column({ default: false })
  isClosed: boolean;

  @Column({
    type: 'enum',
    enum: PaymentType,
    nullable: true,
  })
  paymentType?: PaymentType;

  @Column({ type: 'timestamptz', nullable: true })
  paidAt?: Date;

  @OneToMany(() => Assignment, (a) => a.roomUsage)
  assignments: Assignment[];

  @Column({ type: 'text', nullable: true })
  source?: string;

  @CreateDateColumn()
  createdAt: Date;
}
