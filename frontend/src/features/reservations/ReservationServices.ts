import { api } from "../../services/api";
import type { Showtime } from "../movies/MovieType";
import type {
  Booking,
  CreateBookingPayload,
  CreatePaymentPayload,
  Payment,
} from "./ReservationType";

export const ReservationService = {
  // Récupère une séance précise (film, salle, sièges déjà réservés)
  async getShowtime(id: number | string): Promise<Showtime> {
    const res = await api.get<Showtime>(`/showtimes/${id}`);
    return res.data;
  },

  async create(data: CreateBookingPayload): Promise<Booking> {
    const res = await api.post<Booking>("/bookings", data);
    return res.data;
  },

  async getMine(): Promise<Booking[]> {
    const res = await api.get<Booking[]>("/bookings/me");
    return res.data;
  },

  async getById(id: number | string): Promise<Booking> {
    const res = await api.get<Booking>(`/bookings/${id}`);
    return res.data;
  },

  async pay(data: CreatePaymentPayload): Promise<Payment> {
    const res = await api.post<Payment>("/payments", data);
    return res.data;
  },
};
