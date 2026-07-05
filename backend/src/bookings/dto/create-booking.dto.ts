import { IsArray, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  showtimeId: number;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  seats: string[];
}
