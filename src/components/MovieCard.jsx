import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
export default function MovieCard({ movie }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(movie.imdbID);
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group flex flex-col w-full bg-[#131b2e] rounded-xl overflow-hidden border border-[#1e293b] hover:border-red-500/50 hover:-translate-y-1.5 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-red-950/20"
    >
      <div className="relative overflow-hidden aspect-2/3 w-full bg-slate-800">
        <img
          src={movie.Poster}
          alt={movie.Title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <button
          type="button"
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            favorited ? removeFavorite(movie.imdbID) : addFavorite(movie);
          }}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-base sm:text-lg transition-all shadow-md hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-xs ${
            favorited
              ? "bg-red-500 text-white shadow-red-500/40"
              : "bg-[#131b2e]/80 hover:bg-[#131b2e] text-red-500"
          }`}
        >
          ♥
        </button>
      </div>

      <div className="flex flex-col flex-1 p-3 sm:p-4 justify-between">
        <div>
          <h2 className="text-white font-semibold text-xs sm:text-sm line-clamp-1 group-hover:text-red-400 transition-colors">
            {movie.Title}
          </h2>
        </div>

        <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-800/80 text-[11px] sm:text-xs text-red-200/80">
          <span>{movie.Year}</span>
        </div>
      </div>
    </Link>
  );
}
