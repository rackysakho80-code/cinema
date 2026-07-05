export interface CreateBookingPayload {
  showtimeId: number;
  seats: string[];
}

export interface Payment {
  id: number;
  amount: number;
  status: "pending" | "success" | "failed";
  method: string;
  transactionCode: string;
}

export interface CreatePaymentPayload {
  bookingId: number;
  method: string;
}

export interface BookingShowtime {
  id: number;
  startTime: string;
  movie: {
    id: number;
    title: string;
    image: string;
    duration: number;
  };
  room: {
    id: number;
    name: string;
  };
}

export interface Booking {
  id: number;
  seats: string[];
  code: string;
  showtime: BookingShowtime;
  payments?: Payment[];
}
