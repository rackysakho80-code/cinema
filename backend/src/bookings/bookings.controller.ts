import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  Param,
  UseGuards,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() data: CreateBookingDto, @Req() req: any) {
    return this.bookingsService.create(data, req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMyBookings(@Req() req: any) {
    return this.bookingsService.getMyBookings(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getBookingById(@Param('id') id: number, @Req() req: any) {
    return this.bookingsService.getBookingById(id, req.user.id);
  }
}
