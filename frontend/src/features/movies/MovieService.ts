import { api } from "../../services/api";
import type { Movie, MovieShowtimesResponse } from "./MovieType";

export const MovieService = {
  async getAll(): Promise<Movie[]> {
    const res = await api.get<Movie[]>("/movies");
    return res.data;
  },

  async getById(id: number | string): Promise<Movie> {
    const res = await api.get<Movie>(`/movies/${id}`);
    return res.data;
  },

  // Nécessite d'être connecté (route protégée côté backend)
  async getShowtimes(id: number | string): Promise<MovieShowtimesResponse> {
    const res = await api.get<MovieShowtimesResponse>(`/movies/${id}/showtimes`);
    return res.data;
  },
};
