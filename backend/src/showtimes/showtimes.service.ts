import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Showtime } from './showtime.entity';
import { Movie } from '../movies/movie.entity';
import { Room } from '../rooms/room.entity';

@Injectable()
export class ShowtimesService {
  constructor(
    @InjectRepository(Showtime)
    private showtimeRepo: Repository<Showtime>,

    @InjectRepository(Movie)
    private movieRepo: Repository<Movie>,

    @InjectRepository(Room)
    private roomRepo: Repository<Room>,
  ) {}

  create(data: any) {
    const showtime = this.showtimeRepo.create(data);
    return this.showtimeRepo.save(showtime);
  }

  findAll() {
    return this.showtimeRepo.find({
      relations: ['movie', 'room'],
      order: { startTime: 'ASC' },
    });
  }

  async getOne(id: number) {
    const showtime = await this.showtimeRepo.findOne({
      where: { id },
      relations: ['movie', 'room'],
    });

    if (!showtime) {
      throw new NotFoundException('Séance introuvable');
    }

    return showtime;
  }
}
