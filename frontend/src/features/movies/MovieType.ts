export interface Movie {
  id: number;
  title: string;
  description: string;
  duration: number; // en minutes
  image: string;
  category: string;
}

export interface RoomInfo {
  id: number;
  name: string;
  seats: unknown;
}

export interface Showtime {
  id: number;
  startTime: string;
  reservedSeats: string[];
  movie: Movie;
  room: RoomInfo;
}

export interface MovieShowtimesResponse {
  movie: Movie;
  showtimes: Showtime[];
}
