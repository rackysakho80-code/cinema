import { Controller, Post, Body, Get } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  create(@Body() data: CreateRoomDto) {
    return this.roomsService.create(data);
  }

  @Get()
  findAll() {
    return this.roomsService.findAll();
  }
}
