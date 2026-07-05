import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './booking.entity';
import { Showtime } from '../showtimes/showtime.entity';
import { User } from '../users/user.entity';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepo: Repository<Booking>,

    @InjectRepository(Showtime)
    private showtimeRepo: Repository<Showtime>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(data: CreateBookingDto, userPayload: any) {
    try {
      const showtime = await this.showtimeRepo.findOne({
        where: { id: data.showtimeId },
      });

      if (!showtime) {
        throw new NotFoundException('Séance introuvable');
      }

      const user = await this.userRepo.findOne({
        where: { id: userPayload.id },
      });

      if (!user) {
        throw new NotFoundException('Utilisateur introuvable');
      }

      const reserved = showtime.reservedSeats || [];
      const alreadyTaken = data.seats.some((seat) =>
        reserved.includes(seat),
      );

      if (alreadyTaken) {
        throw new BadRequestException(
          'Un ou plusieurs sièges sont déjà réservés',
        );
      }

      showtime.reservedSeats = [
        ...new Set([...reserved, ...data.seats]),
      ];
      await this.showtimeRepo.save(showtime);

      const booking = this.bookingRepo.create({
        seats: data.seats,
        showtime,
        user,
        code: Math.random().toString(36).substring(2, 8).toUpperCase(),
      });

      const saved = await this.bookingRepo.save(booking);
      return await this.bookingRepo.findOne({
        where: { id: saved.id },
        relations: ['showtime', 'showtime.movie', 'showtime.room', 'payments'],
      });
    } catch (error) {
      console.error('Erreur Booking:', error);
      throw new InternalServerErrorException('Erreur interne du serveur');
    }
  }

  async getMyBookings(userId: number) {
    return await this.bookingRepo.find({
      where: { user: { id: userId } },
      relations: ['showtime', 'showtime.movie', 'showtime.room'],
      order: { id: 'DESC' },
    });
  }

  async getBookingById(bookingId: number, userId: number) {
    const booking = await this.bookingRepo.findOne({
      where: { id: bookingId },
      relations: ['showtime', 'showtime.movie', 'showtime.room', 'user', 'payments'],
    });

    if (!booking) {
      throw new NotFoundException('Réservation introuvable');
    }

    if (booking.user.id !== userId) {
      throw new ForbiddenException('Accès refusé');
    }

    return booking;
  }
}
