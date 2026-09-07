import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
export default function Favorites() {
  const { favorites } = useFavorites();
  return (
    <>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-white font-bold text-2xl mb-6">Your Favorites</h1>
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <span className="text-6xl">♥</span>
            <p className="text-slate-400 text-sm">No favorites yet</p>
          </div>
        ) : (
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5 md:gap-6 pb-12">
            {favorites.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
