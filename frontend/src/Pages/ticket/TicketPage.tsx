import Navbar from "../../components/layout/Navbar";
import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { ReservationService } from "../../features/reservations/ReservationServices";
import type { Booking } from "../../features/reservations/ReservationType";

export default function TicketPage() {
  const { id } = useParams();
  const location = useLocation();
  const stateBooking = (location.state as { booking?: Booking } | null)?.booking;

  const [booking, setBooking] = useState<Booking | null>(stateBooking ?? null);
  const [loading, setLoading] = useState(!stateBooking);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (stateBooking || !id) return;

    setLoading(true);
    ReservationService.getById(id)
      .then(setBooking)
      .catch(() => setError("Impossible de charger ce billet."))
      .finally(() => setLoading(false));
  }, [id, stateBooking]);

  if (loading) {
    return (
      <div className="bg-black text-white min-h-screen">
        <Navbar />
        <p className="text-gray-400 pt-24 text-center">Chargement...</p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="bg-black text-white min-h-screen">
        <Navbar />
        <p className="text-red-400 pt-24 text-center">
          {error ?? "Billet introuvable."}
        </p>
      </div>
    );
  }

  const paymentStatus = booking.payments?.[booking.payments.length - 1]?.status;

  const qrData = JSON.stringify({
    movie: booking.showtime?.movie?.title || "Film inconnu",
    time: booking.showtime?.startTime || "",
    salle: booking.showtime?.room?.name || "Salle inconnue",
    seats: booking.seats,
    code: booking.code,
  });

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="px-6 py-10 max-w-md mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">🎟️ Ticket numérique</h1>

        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
          <div className="bg-white p-4 rounded mb-6 flex justify-center">
            <QRCodeCanvas value={qrData} size={180} />
          </div>

          <h2 className="text-2xl font-bold mb-2">{booking.showtime?.movie?.title || "Film inconnu"}</h2>

          <p className="text-gray-300">
            🕒{" "}
            {booking.showtime ? new Date(booking.showtime.startTime).toLocaleString("fr-FR", {
              dateStyle: "medium",
              timeStyle: "short",
            }) : "Date inconnue"}{" "}
            • 🏛️ {booking.showtime?.room?.name || "Salle inconnue"}
          </p>

          <p className="text-gray-300 mt-2">
            🪑 Sièges : <span className="text-white">{booking.seats.join(", ")}</span>
          </p>

          <p className="text-gray-300 mt-4">
            🔐 Code de réservation :
            <span className="text-red-500 font-bold"> {booking.code}</span>
          </p>

          {paymentStatus && (
            <p className="text-gray-300 mt-2">
              💳 Paiement :{" "}
              <span
                className={
                  paymentStatus === "success"
                    ? "text-green-400"
                    : paymentStatus === "failed"
                    ? "text-red-400"
                    : "text-yellow-400"
                }
              >
                {paymentStatus}
              </span>
            </p>
          )}

          <p className="text-gray-500 text-sm mt-6">
            Présentez ce ticket à l'entrée du cinéma.
          </p>
        </div>
      </section>
    </div>
  );
}
