import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { Movie } from '../movies/movie.entity';
import { Booking } from '../bookings/booking.entity';
import { User } from '../users/user.entity';
import { Showtime } from '../showtimes/showtime.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Movie, Booking, User, Showtime]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
