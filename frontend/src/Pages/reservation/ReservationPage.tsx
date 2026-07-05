import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/ui/Button";
import { ReservationService } from "../../features/reservations/ReservationServices";
import type { Showtime } from "../../features/movies/MovieType";
import axios from "axios";

const PRICE_PER_SEAT = 3000;

// Construit la liste des sièges d'une salle à partir de la config du backend
// (tableau de codes "A1", "A2", ...) ou d'une valeur par défaut (8 rangées x 12 sièges).
function buildSeatRows(rawSeats: unknown): string[][] {
  let seatIds: string[] = [];

  if (Array.isArray(rawSeats) && rawSeats.every((s) => typeof s === "string")) {
    seatIds = rawSeats as string[];
  } else {
    const rows = 8;
    const seatsPerRow = 12;
    for (let r = 0; r < rows; r++) {
      const rowLetter = String.fromCharCode(65 + r);
      for (let s = 1; s <= seatsPerRow; s++) {
        seatIds.push(`${rowLetter}${s}`);
      }
    }
  }

  const grouped = new Map<string, string[]>();
  seatIds.forEach((seatId) => {
    const rowLetter = seatId.replace(/[0-9]/g, "") || "?";
    if (!grouped.has(rowLetter)) grouped.set(rowLetter, []);
    grouped.get(rowLetter)!.push(seatId);
  });

  return Array.from(grouped.values());
}

export default function ReservationPage() {
  const { id } = useParams(); // id de la séance (showtime)
  const navigate = useNavigate();

  const [showtime, setShowtime] = useState<Showtime | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    ReservationService.getShowtime(id)
      .then(setShowtime)
      .catch(() => setError("Impossible de charger cette séance."))
      .finally(() => setLoading(false));
  }, [id]);

  const seatRows = useMemo(
    () => buildSeatRows(showtime?.room?.seats),
    [showtime],
  );
  const occupiedSeats = showtime?.reservedSeats ?? [];

  const toggleSeat = (seat: string) => {
    if (occupiedSeats.includes(seat)) return;

    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat],
    );
  };

  const total = selectedSeats.length * PRICE_PER_SEAT;

  const handleContinue = async () => {
    if (!showtime || selectedSeats.length === 0) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const booking = await ReservationService.create({
        showtimeId: showtime.id,
        seats: selectedSeats,
      });
      navigate("/paiement", { state: { booking } });
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        setSubmitError(
          Array.isArray(err.response.data.message)
            ? err.response.data.message.join(", ")
            : err.response.data.message,
        );
      } else {
        setSubmitError("Impossible de créer la réservation.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="px-6 py-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Choix des sièges</h1>

        {loading && <p className="text-gray-400">Chargement...</p>}
        {error && <p className="text-red-400">{error}</p>}

        {showtime && (
          <>
            <p className="text-gray-400 mb-6">
              {showtime.movie?.title || "Film inconnu"} • {showtime.room?.name || "Salle inconnue"} •{" "}
              {showtime.startTime ? new Date(showtime.startTime).toLocaleString("fr-FR", {
                dateStyle: "medium",
                timeStyle: "short",
              }) : "Date inconnue"}
            </p>

            <div className="bg-gray-700 text-center py-2 rounded mb-8">ÉCRAN</div>

            <div className="grid gap-4">
              {seatRows.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center gap-2 flex-wrap">
                  {row.map((seatId) => {
                    const isOccupied = occupiedSeats.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);

                    return (
                      <div
                        key={seatId}
                        onClick={() => toggleSeat(seatId)}
                        className={`
                          w-8 h-8 rounded cursor-pointer border
                          flex items-center justify-center text-xs
                          ${
                            isOccupied
                              ? "bg-red-600 border-red-700 cursor-not-allowed"
                              : isSelected
                              ? "bg-yellow-400 text-black border-yellow-500"
                              : "bg-green-600 border-green-700 hover:bg-green-500"
                          }
                        `}
                      >
                        {seatId}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-10 bg-gray-900 p-6 rounded-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4">Récapitulatif</h2>

              <p className="text-gray-300">
                Sièges sélectionnés :{" "}
                {selectedSeats.length > 0 ? selectedSeats.join(", ") : "Aucun"}
              </p>

              <p className="text-gray-300 mt-2">
                Prix total : <span className="text-red-500">{total} FCFA</span>
              </p>

              {submitError && (
                <p className="text-red-400 mt-2 text-sm">{submitError}</p>
              )}

              <Button
                disabled={selectedSeats.length === 0 || submitting}
                onClick={handleContinue}
                className="mt-6 w-full"
              >
                {submitting ? "Réservation en cours..." : "Continuer vers le paiement"}
              </Button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
