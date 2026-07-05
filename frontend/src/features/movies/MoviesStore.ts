import { useCallback, useEffect, useState } from "react";
import type { Movie, MovieShowtimesResponse } from "./MovieType";
import { MovieService } from "./MovieService";

// "Store" = petits hooks React qui centralisent le fetch + l'état des films

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    MovieService.getAll()
      .then((data) => {
        if (mounted) setMovies(data);
      })
      .catch(() => {
        if (mounted) setError("Impossible de charger les films.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { movies, loading, error };
}

export function useMovieShowtimes(id?: string | number) {
  const [data, setData] = useState<MovieShowtimesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    MovieService.getShowtimes(id)
      .then(setData)
      .catch(() => setError("Impossible de charger les séances."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}
