import Navbar from "../../components/layout/Navbar";
import Button from "../../components/ui/Button";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ReservationService } from "../../features/reservations/ReservationServices";
import type { Booking } from "../../features/reservations/ReservationType";
import axios from "axios";

const PRICE_PER_SEAT = 3000;

export default function PaiementPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = (location.state as { booking?: Booking } | null)?.booking;

  const [method, setMethod] = useState<string>("wave");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!booking) {
    return (
      <div className="bg-black text-white min-h-screen">
        <Navbar />
        <section className="px-6 py-24 max-w-3xl mx-auto text-center">
          <p className="text-gray-400 mb-6">
            Aucune réservation en cours. Merci de choisir vos sièges d'abord.
          </p>
          <Button onClick={() => navigate("/films")}>Voir les films</Button>
        </section>
      </div>
    );
  }

  const total = booking.seats.length * PRICE_PER_SEAT;

  const handlePay = async () => {
    setSubmitting(true);
    setError(null);

    try {
      const payment = await ReservationService.pay({ bookingId: booking.id, method });
      const updatedBooking = { ...booking, payments: [payment] };
      navigate(`/ticket/${booking.id}`, { state: { booking: updatedBooking } });
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Le paiement a échoué. Veuillez réessayer.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="px-6 py-10 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Paiement</h1>

        {/* RÉCAP */}
        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700 mb-8">
          <h2 className="text-2xl font-bold mb-4">Récapitulatif</h2>

          <p className="text-gray-300">
            🎬 Film :{" "}
            <span className="text-white">{booking.showtime?.movie?.title || "Film inconnu"}</span>
          </p>

          <p className="text-gray-300 mt-1">
            🕒 Séance :{" "}
            <span className="text-white">
              {booking.showtime ? new Date(booking.showtime.startTime).toLocaleString("fr-FR", {
                dateStyle: "medium",
                timeStyle: "short",
              }) : "Date inconnue"}
            </span>
          </p>

          <p className="text-gray-300 mt-1">
            🏛️ Salle : <span className="text-white">{booking.showtime?.room?.name || "Salle inconnue"}</span>
          </p>

          <p className="text-gray-300 mt-1">
            🪑 Sièges : <span className="text-white">{booking.seats.join(", ")}</span>
          </p>

          <p className="text-gray-300 mt-3 text-xl">
            💰 Total : <span className="text-red-500">{total} FCFA</span>
          </p>
        </div>

        {/* MOYENS DE PAIEMENT */}
        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700 mb-8">
          <h2 className="text-2xl font-bold mb-4">Méthode de paiement</h2>

          <div className="flex flex-col gap-4">
            <label className="flex items-center gap-3 bg-gray-800 p-3 rounded cursor-pointer">
              <input
                type="radio"
                name="pay"
                className="accent-red-600"
                checked={method === "wave"}
                onChange={() => setMethod("wave")}
              />
              Wave
            </label>

            <label className="flex items-center gap-3 bg-gray-800 p-3 rounded cursor-pointer">
              <input
                type="radio"
                name="pay"
                className="accent-red-600"
                checked={method === "orange"}
                onChange={() => setMethod("orange")}
              />
              Orange Money
            </label>

            <label className="flex items-center gap-3 bg-gray-800 p-3 rounded cursor-pointer">
              <input
                type="radio"
                name="pay"
                className="accent-red-600"
                checked={method === "free"}
                onChange={() => setMethod("free")}
              />
              Free Money
            </label>

            <label className="flex items-center gap-3 bg-gray-800 p-3 rounded cursor-pointer">
              <input
                type="radio"
                name="pay"
                className="accent-red-600"
                checked={method === "card"}
                onChange={() => setMethod("card")}
              />
              Carte bancaire (Visa / Mastercard)
            </label>
          </div>
        </div>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <Button disabled={submitting} onClick={handlePay} className="w-full text-lg py-3">
          {submitting ? "Paiement en cours..." : "Payer maintenant"}
        </Button>
      </section>
    </div>
  );
}
