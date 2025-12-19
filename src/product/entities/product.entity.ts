import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  ManyToMany,
  JoinTable,
  JoinColumn,
} from 'typeorm';
import { Category } from 'src/category/entities/category.entity';
import { Addon } from './addon.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { Statuses } from 'src/common/enums/status.enum';
import { Size } from './size.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  detailedDescription: string;

  @Column({ type: 'decimal', precision: 10, scale: 2})
  price: number;

  @Column({ type: 'enum', enum: Statuses, default: Statuses.ACTIVE })
  status: Statuses;

  @Column({ type: 'decimal', precision: 6, scale: 3, nullable: true })
  weight: number;

  @Column({ nullable: true })
  preparationTime: string;

  @Column({ type: 'float', nullable: true })
  calories: number;

  @Column({ nullable: true })
  temperature: string;

  @Column({ nullable: true })
  availability: string; // e.g., "all-day", "breakfast", etc.

  @Column({ nullable: true })
  stock: number;

  @Column({ default: false, nullable: true })
  isSpicy: boolean;

  @Column({ default: false, nullable: true })
  isVegetarian: boolean;

  @Column({ default: false, nullable: true })
  isVegan: boolean;

  @Column({ default: false, nullable: true })
  isGlutenFree: boolean;

  @Column({ default: false, nullable: true })
  isChefRecommendation: boolean;

  @Column({ default: false, nullable: true })
  isNewItem: boolean;

  @Column({ default: false, nullable: true })
  isPopular: boolean;

  @Column('text', { array: true, nullable: true })
  ingredients: string[];

  @ManyToMany(() => Addon, { cascade: true, onDelete: 'CASCADE' })
  @JoinTable()
  addons: Addon[];

  @ManyToMany(() => Size, { cascade: true, onDelete: 'CASCADE' })
  @JoinTable()
  sizes: Size[];

  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @ManyToOne(() => Hotel, (hotel) => hotel.products, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hotelId' })
  hotel: Hotel;

  @Column()
  hotelId: number;

  @Column()
  categoryId: number;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ nullable: true })
  imagePublicId: string;
}