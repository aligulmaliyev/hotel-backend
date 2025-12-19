import { Statuses } from 'src/common/enums/status.enum';
import { Product } from 'src/product/entities/product.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description?: string;

  @Column({ type: 'enum', enum: Statuses })
  status: Statuses;

  @ManyToOne(() => Hotel, (hotel) => hotel.categories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'hotelId' })
  hotel: Hotel;

  @Column()
  hotelId: number;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}
