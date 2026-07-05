import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ShowtimesService } from './showtimes.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('showtimes')
export class ShowtimesController {
  constructor(private readonly showtimesService: ShowtimesService) {}

  @Post()
  create(@Body() data: any) {
    return this.showtimesService.create(data);
  }

  @Get()
  findAll() {
    return this.showtimesService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getOne(@Param('id') id: number) {
    return this.showtimesService.getOne(id);
  }
}
