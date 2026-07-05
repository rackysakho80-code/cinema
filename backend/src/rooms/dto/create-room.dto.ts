export class CreateRoomDto {
  name: string;
  seats: {
    rows: number;
    cols: number;
  };
}
