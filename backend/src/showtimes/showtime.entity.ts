import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Movie } from '../movies/movie.entity';
import { Room } from '../rooms/room.entity';
import { Booking } from '../bookings/booking.entity';

@Entity()
export class Showtime {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  startTime: Date;

  @Column('json')
  reservedSeats: string[];

  @ManyToOne(() => Movie)
  movie: Movie;

  @ManyToOne(() => Room)
  room: Room;

  @OneToMany(() => Booking, (booking) => booking.showtime)
  bookings: Booking[];
}
