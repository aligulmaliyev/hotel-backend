import { Statuses } from 'src/common/enums/status.enum';
import { Category } from 'src/category/entities/category.entity';
import { Product } from 'src/product/entities/product.entity';
import { User } from 'src/user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Room } from 'src/room/entities/room.entity';
import { Order } from 'src/order/entities/order.entity';
import { QRCode } from 'src/qr-code/entities/qr-code.entity';

@Entity()
export class Hotel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  legalName?: string;

  @Column({ nullable: true })
  isOrderable?: boolean;
  
  @Column()
  country: string;

  @Column()
  city: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ type: 'enum', enum: Statuses, nullable: true })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Category, (category) => category.hotel)
  categories: Category[];

  @OneToMany(() => Product, (product) => product.hotel)
  products: Product[];

  @OneToMany(() => Room, (room) => room.hotel)
  rooms: Room[];

  @OneToMany(() => User, (users) => users.hotel)
  users: User[];

  @OneToMany(() => User, (waiter) => waiter.hotel)
  waiters: User[];

  @OneToMany(() => Order, (item) => item.hotel)
  orders: Order[];

  @OneToMany(() => QRCode, (qrCode) => qrCode.hotel)
  qrCodes: QRCode[];
}
