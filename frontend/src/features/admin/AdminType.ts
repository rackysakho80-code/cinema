export interface TopFilm {
  title: string;
  count: number;
}

export interface AdminStats {
  totalFilms: number;
  totalTickets: number;
  totalUsers: number;
  revenue: number;
  topFilms: TopFilm[];
}
