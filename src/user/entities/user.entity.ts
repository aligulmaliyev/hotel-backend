import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Statuses } from 'src/common/enums/status.enum';
import { UserRole } from 'src/common/enums/user-role.enum';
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
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  name: string;

  @Column({ type: 'enum', enum: Statuses, default: Statuses.ACTIVE })
  accountStatus: Statuses;

  @Column({ type: 'enum', enum: UserRole, array: true })
  roles: UserRole[];

  @OneToMany(() => Assignment, (assignment) => assignment.waiter)
  assignments: Assignment[];

  @ManyToOne(() => Hotel, (hotel) => hotel.users, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hotelId' })
  hotel: Hotel;

  @Column({ nullable: true })
  hotelId: number;
}
