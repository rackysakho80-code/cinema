import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './room.entity';
import { CreateRoomDto } from './dto/create-room.dto';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomRepo: Repository<Room>,
  ) {}

  create(data: CreateRoomDto) {
    const room = this.roomRepo.create(data);
    return this.roomRepo.save(room);
  }

  findAll() {
    return this.roomRepo.find();
  }
}
