import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from '../movies/movie.entity';
import { Booking } from '../bookings/booking.entity';
import { User } from '../users/user.entity';
import { Showtime } from '../showtimes/showtime.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepo: Repository<Movie>,

    @InjectRepository(Booking)
    private bookingsRepo: Repository<Booking>,

    @InjectRepository(User)
    private usersRepo: Repository<User>,

    @InjectRepository(Showtime)
    private showtimesRepo: Repository<Showtime>,
  ) {}

  async getStats() {

    const totalFilms = await this.moviesRepo.count();

    const bookings = await this.bookingsRepo.find({
      relations: ['showtime'],
    });

    const totalTickets = bookings.reduce(
      (sum, b) => sum + (b.seats ? b.seats.length : 0),
      0,
    );

    const revenue = bookings.reduce(
      (sum, b) => sum + (b.seats ? b.seats.length : 0) * 3000, // prix fixe 3000 FCFA
      0,
    );

    const totalUsers = await this.usersRepo.count();

    const showtimes = await this.showtimesRepo.find({
      relations: ['movie'],
    });

    const filmSales: Record<string, number> = {};

    showtimes.forEach((s) => {
      const count = s.reservedSeats?.length || 0;
      const title = s.movie ? s.movie.title : 'Film inconnu';

      if (!filmSales[title]) filmSales[title] = 0;
      filmSales[title] += count;
    });

    const topFilms = Object.entries(filmSales)
      .map(([title, count]) => ({ title, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      totalFilms,
      totalTickets,
      totalUsers,
      revenue,
      topFilms,
    };
  }
}
