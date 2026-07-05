import { useParams, Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/ui/Button";
import { useMovieShowtimes } from "../../features/movies/MoviesStore";

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h${m.toString().padStart(2, "0")}` : `${m}min`;
}

export default function SeancesPage() {
  const { id } = useParams();
  const { data, loading, error } = useMovieShowtimes(id);

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="px-6 py-10 max-w-5xl mx-auto">
        {loading && <p className="text-gray-400 pt-16">Chargement...</p>}

        {error && (
          <div className="pt-16">
            <p className="text-red-400 mb-4">{error}</p>
            <Link to="/auth/login" className="text-blue-500 underline">
              Se connecter pour voir les séances
            </Link>
          </div>
        )}

        {data && (
          <>
            {/* HEADER FILM */}
            <div className="flex flex-col md:flex-row gap-8">
              <img
                src={data.movie.image}
                alt={data.movie.title}
                className="w-full md:w-1/3 rounded-lg shadow-lg"
              />

              <div>
                <h1 className="text-4xl font-bold mb-2">{data.movie.title}</h1>
                <p className="text-gray-400 mb-4">
                  {data.movie.category} • {formatDuration(data.movie.duration)}
                </p>
                <p className="text-gray-300">{data.movie.description}</p>
              </div>
            </div>

            {/* SÉANCES */}
            <h2 className="text-3xl font-bold mt-10 mb-6">Séances disponibles</h2>

            {data.showtimes.length === 0 && (
              <p className="text-gray-400">
                Aucune séance programmée pour ce film pour le moment.
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.showtimes.map((s) => (
                <div
                  key={s.id}
                  className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-700"
                >
                  <p className="text-2xl font-bold">
                    {new Date(s.startTime).toLocaleDateString("fr-FR", {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                    })}
                  </p>
                  <p className="text-gray-400">
                    {new Date(s.startTime).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="text-gray-500">{s.room?.name}</p>

                  <Link to={`/reservation/${s.id}`}>
                    <Button className="mt-4 w-full">Réserver</Button>
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
