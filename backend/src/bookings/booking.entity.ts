import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Showtime } from '../showtimes/showtime.entity';
import { Payment } from '../payment/payment.entity';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('simple-array')
  seats: string[];

  @Column()
  code: string;

  @ManyToOne(() => User, (user) => user.bookings)
  user: User;

  @ManyToOne(() => Showtime, (showtime) => showtime.bookings, { eager: true })
  showtime: Showtime;

  @OneToMany(() => Payment, (payment) => payment.booking, { cascade: true })
  payments: Payment[];
}
