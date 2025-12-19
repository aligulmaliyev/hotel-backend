import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Addon {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  price: number;
}