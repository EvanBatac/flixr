import { useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    try {
      setIsLoading(true);
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`,
      );

      const data = await res.json();
      if (data.Response === "False") throw new Error(data.Error);
      setMovies(data.Search);
      setQuery("");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col items-center gap-6 sm:gap-8">
      <div className="flex flex-col items-center gap-2 sm:gap-3 text-center px-2">
        <h1 className="text-white font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
          Explore the <span className="text-red-500">Infinite</span> Reel.
        </h1>
        <p className="text-red-200/80 text-xs sm:text-sm md:text-base max-w-md sm:max-w-xl leading-relaxed">
          Discover millions of movies, explore verified community ratings, and
          curate your personal cinematic collection in high fidelity.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md sm:max-w-xl flex items-center gap-2 bg-[#131b2e] border border-[#334155] p-1.5 sm:p-2 rounded-xl focus-within:border-red-500/80 transition-all shadow-lg"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 min-w-0 bg-transparent px-3 py-1.5 text-sm sm:text-base text-red-100 placeholder:text-slate-400 outline-none focus:ring-0"
          type="text"
          placeholder="Search for any movie..."
        />
        <button
          type="submit"
          className="text-stone-900 bg-red-500 text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-lg font-semibold hover:bg-red-400 active:scale-95 cursor-pointer transition shrink-0"
        >
          Search
        </button>
      </form>

      {isLoading && (
        <p className="text-red-300 text-sm">Searching for movies...</p>
      )}

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {!isLoading && !error && (
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5 md:gap-6 pb-12">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
