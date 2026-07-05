import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './movie.entity';
import { Showtime } from '../showtimes/showtime.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepo: Repository<Movie>,

    @InjectRepository(Showtime)
    private showtimesRepo: Repository<Showtime>,
  ) {}

  create(data: any) {
    const movie = this.moviesRepo.create(data);
    return this.moviesRepo.save(movie);
  }

  findAll() {
    return this.moviesRepo.find();
  }

  findOne(id: number) {
    return this.moviesRepo.findOne({ where: { id } });
  }

  update(id: number, data: any) {
    return this.moviesRepo.update(id, data);
  }

  remove(id: number) {
    return this.moviesRepo.delete(id);
  }

  async getMovieShowtimes(movieId: number) {
    const movie = await this.moviesRepo.findOne({
      where: { id: movieId },
    });

    if (!movie) {
      throw new NotFoundException('Film introuvable');
    }

    const showtimes = await this.showtimesRepo.find({
      where: { movie: { id: movieId } },
      relations: ['room'],
      order: { startTime: 'ASC' },
    });

    return {
      movie,
      showtimes,
    };
  }
}
