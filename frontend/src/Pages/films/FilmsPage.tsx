import Navbar from "../../components/layout/Navbar";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import { useMovies } from "../../features/movies/MoviesStore";

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h${m.toString().padStart(2, "0")}` : `${m}min`;
}

export default function FilmsPage() {
  const { movies, loading, error } = useMovies();

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="px-6 py-16">
        <h1 className="text-4xl font-bold mb-10">Films à l'affiche</h1>

        {loading && <p className="text-gray-400">Chargement des films...</p>}

        {error && <p className="text-red-400">{error}</p>}

        {!loading && !error && movies.length === 0 && (
          <p className="text-gray-400">Aucun film disponible pour le moment.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {movies.map((movie) => (
            <Card key={movie.id} className="p-0 overflow-hidden">
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = "none";
                  const placeholder = document.createElement("div");
                  placeholder.className = "w-full h-96 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900";
                  placeholder.innerHTML = `<span class="text-6xl"></span>`;
                  target.parentNode?.insertBefore(placeholder, target);
                }}
              />

              <div className="p-4">
                <h2 className="text-2xl font-bold">{movie.title}</h2>
                <p className="text-gray-400">
                  {movie.category} • {formatDuration(movie.duration)}
                </p>

                <Link to={`/films/${movie.id}`}>
                  <Button className="mt-4 w-full">Voir les séances</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
