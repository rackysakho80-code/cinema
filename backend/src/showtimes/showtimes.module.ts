import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Showtime } from './showtime.entity';
import { ShowtimesService } from './showtimes.service';
import { ShowtimesController } from './showtimes.controller';
import { Movie } from '../movies/movie.entity';
import { Room } from '../rooms/room.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Showtime, Movie, Room])],
  controllers: [ShowtimesController],
  providers: [ShowtimesService],
  exports: [TypeOrmModule],
})
export class ShowtimesModule {}
