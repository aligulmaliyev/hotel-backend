import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { Order } from 'src/order/entities/order.entity';
import { QRCode } from 'src/qr-code/entities/qr-code.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

@Entity('room')
export class Room {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  number: number;

  @Column()
  type: string;

  @Column()
  floor: number;

  @Column({ default: 'available' })
  availability:
    | 'available'
    | 'occupied'
    | 'cleaning'
    | 'maintenance'
    | 'reserved';

  @Column()
  price: number;

  @Column()
  maxGuests: number;

  @Column()
  size: number;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column('simple-array', { default: '' })
  amenities: string[];

  @ManyToOne(() => Hotel, (hotel) => hotel.rooms, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hotelId' })
  hotel: Hotel;

  @Column()
  hotelId: number;

  @OneToMany(() => Assignment, (assignment) => assignment.room, {
    nullable: true,
  })
  assignments: Assignment[];

  @OneToMany(() => Order, (item) => item.room, { nullable: true })
  orders: Order[];

  @OneToMany(() => QRCode, (qrCode) => qrCode.room, { nullable: true })
  qrCodes: QRCode[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
