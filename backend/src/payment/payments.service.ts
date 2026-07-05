import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { Booking } from '../bookings/booking.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,

    @InjectRepository(Booking)
    private bookingRepo: Repository<Booking>,
  ) {}

  async create(data: any) {
    const booking = await this.bookingRepo.findOne({
      where: { id: data.bookingId },
      relations: ['payments'],
    });

    if (!booking) {
      throw new NotFoundException('Réservation introuvable');
    }

    const amount = booking.seats.length * 3000;

    const payment = this.paymentRepo.create({
      amount,
      method: data.method,
      status: 'pending',
      booking,
    });

    const saved = await this.paymentRepo.save(payment);

    if (data.method === 'wave') {
      return this.simulateWave(saved);
    }

    if (data.method === 'orange') {
      return this.simulateOrange(saved);
    }

    if (data.method === 'free') {
      return this.simulateFree(saved);
    }

    if (data.method === 'card') {
      return this.simulateCard(saved);
    }

    return saved;
  }

  async simulateWave(payment: Payment) {
    payment.status = 'success';
    payment.transactionCode =
      'WAVE-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    return this.paymentRepo.save(payment);
  }

  async simulateOrange(payment: Payment) {
    payment.status = 'success';
    payment.transactionCode =
      'OM-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    return this.paymentRepo.save(payment);
  }

  async simulateFree(payment: Payment) {
    payment.status = 'success';
    payment.transactionCode =
      'FREE-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    return this.paymentRepo.save(payment);
  }

  async simulateCard(payment: Payment) {
    payment.status = 'success';
    payment.transactionCode =
      'CARD-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    return this.paymentRepo.save(payment);
  }

  async findOne(id: number) {
    const payment = await this.paymentRepo.findOne({ where: { id } });

    if (!payment) {
      throw new NotFoundException('Paiement introuvable');
    }

    return payment;
  }

  async updateStatus(id: number, status: string) {
    const payment = await this.paymentRepo.findOne({ where: { id } });

    if (!payment) {
      throw new NotFoundException('Paiement introuvable');
    }

    if (!['pending', 'success', 'failed'].includes(status)) {
      throw new BadRequestException('Statut invalide');
    }

    payment.status = status;
    return this.paymentRepo.save(payment);
  }

  async findAll() {
    return this.paymentRepo.find();
  }
}
