import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Booking } from '../bookings/booking.entity';

@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @Column({ default: 'pending' })
  status: string; 

  @ManyToOne(() => Booking, (booking) => booking.payments, { eager: true })
  booking: Booking;

  @Column()
  method: string; // wave, orange

  @Column({ nullable: true })
  transactionCode: string;
}
