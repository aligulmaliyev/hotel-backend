import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { RoomUsage } from "./room-usage.entity";

// room-usage-extra.entity.ts
@Entity('room_usage_extras')
export class RoomUsageExtra {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  roomUsageId: number;

  @ManyToOne(() => RoomUsage, (ru) => ru.extras, {
    onDelete: 'CASCADE',
  })
  roomUsage: RoomUsage;

  @Column()
  title: string; // "Televizor zədələnib"

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'decimal' })
  price: number;

  @Column({ default: false })
  isDamage: boolean; // true = zərər, false = extra service

  @CreateDateColumn()
  createdAt: Date;
}
