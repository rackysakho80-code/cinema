import DashboardLayout from "./components/DashboardLayout";
import ReservationTable from "./components/ReservationTable";
import { useMyBookings } from "../../features/reservations/ReservationStore";

export default function Reservations() {
  const { bookings, loading, error } = useMyBookings();

  const rows = bookings.map((b) => ({
    id: b.id,
    film: b.showtime.movie.title,
    date: new Date(b.showtime.startTime).toLocaleDateString("fr-FR"),
    salle: b.showtime.room.name,
    seat: b.seats.join(", "),
    status: b.payments?.[b.payments.length - 1]?.status ?? "en attente",
  }));

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Mes réservations</h1>

      {loading && <p className="text-gray-400">Chargement...</p>}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && rows.length === 0 && (
        <p className="text-gray-400">Vous n'avez pas encore de réservation.</p>
      )}
      {!loading && !error && rows.length > 0 && <ReservationTable data={rows} />}
    </DashboardLayout>
  );
}
