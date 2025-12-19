import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('hotel_channel_config')
@Index(['hotelId', 'source'], { unique: true })
export class HotelChannelConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  hotelId: number;

  @Column({ default: 'BOOKING_COM' })
  source: 'BOOKING_COM';

  @Column({ type: 'varchar' })
  bookingPropertyId: string;

  @Column({ type: 'varchar' })
  reservationsUrl: string;

  @Column({ type: 'varchar', nullable: true })
  partnerId: string | null;

  // gizli sahələr
  @Column({ type: 'varchar', nullable: true })
  username: string | null;

  @Column({ type: 'varchar', nullable: true })
  password: string | null;

  @Column({ type: 'varchar', nullable: true })
  apiToken: string | null;

  @Column({ type: 'boolean', default: true })
  enabled: boolean;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
