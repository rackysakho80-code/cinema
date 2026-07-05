import { useCallback, useEffect, useState } from "react";
import type { Booking } from "./ReservationType";
import { ReservationService } from "./ReservationServices";

export function useMyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(() => {
    setLoading(true);
    setError(null);

    ReservationService.getMine()
      .then(setBookings)
      .catch(() => setError("Impossible de charger vos réservations."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { bookings, loading, error, refetch };
}
