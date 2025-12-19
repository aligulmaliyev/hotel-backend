import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Addon } from 'src/product/entities/addon.entity';
import { Product } from 'src/product/entities/product.entity';
import { Order } from './order.entity';
import { Size } from 'src/product/entities/size.entity';

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  order: Order;

  @ManyToOne(() => Product, {onDelete: 'CASCADE' })
  product: Product;

  @Column()
  quantity: number;

  @Column()
  totalPrice: number;

  @ManyToOne(() => Size)
  @JoinColumn()
  size: Size;

  @Column({ nullable: true })
  spicy: string;

  @Column({ nullable: true })
  note: string;

  @ManyToMany(() => Addon, { onDelete: 'CASCADE' })
  @JoinTable()
  addons: Addon[];
}
