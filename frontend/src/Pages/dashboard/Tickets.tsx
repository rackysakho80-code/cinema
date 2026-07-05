import DashboardLayout from "./components/DashboardLayout";
import TicketCard from "./components/TicketCard";
import { useMyBookings } from "../../features/reservations/ReservationStore";

export default function Tickets() {
  const { bookings, loading, error } = useMyBookings();

  // On ne montre que les billets déjà payés avec succès
  const tickets = bookings
    .filter((b) => b.payments?.some((p) => p.status === "success"))
    .map((b) => ({
      film: b.showtime.movie.title,
      date: new Date(b.showtime.startTime).toLocaleDateString("fr-FR"),
      salle: b.showtime.room.name,
      seat: b.seats.join(", "),
      code: b.code,
    }));

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Mes billets</h1>

      {loading && <p className="text-gray-400">Chargement...</p>}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && tickets.length === 0 && (
        <p className="text-gray-400">Vous n'avez pas encore de billet payé.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tickets.map((t, i) => (
          <TicketCard key={i} {...t} />
        ))}
      </div>
    </DashboardLayout>
  );
}
