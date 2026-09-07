import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`,
        );
        const data = await res.json();
        if (data.Response === "False")
          throw new Error(data.Error || "Movie not found");
        setMovie(data);
      } catch (err) {
        setError(err.message);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    }
    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-slate-100 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Back button skeleton */}
          <div className="w-28 h-8 bg-slate-800 rounded-lg animate-pulse mb-8" />

          {/* Main content skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="md:col-span-4 max-w-[320px] mx-auto md:mx-0 w-full">
              <div className="aspect-2/3 w-full bg-slate-800 rounded-2xl animate-pulse" />
              <div className="h-20 bg-slate-800 rounded-xl animate-pulse mt-4" />
            </div>
            <div className="md:col-span-8 flex flex-col gap-6">
              <div className="h-10 bg-slate-800 rounded-lg w-3/4 animate-pulse" />
              <div className="flex gap-3">
                <div className="h-6 w-16 bg-slate-800 rounded-md animate-pulse" />
                <div className="h-6 w-20 bg-slate-800 rounded-md animate-pulse" />
                <div className="h-6 w-24 bg-slate-800 rounded-md animate-pulse" />
              </div>
              <div className="flex gap-2">
                <div className="h-7 w-20 bg-slate-800 rounded-full animate-pulse" />
                <div className="h-7 w-20 bg-slate-800 rounded-full animate-pulse" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="h-20 bg-slate-800 rounded-xl animate-pulse" />
                <div className="h-20 bg-slate-800 rounded-xl animate-pulse" />
                <div className="h-20 bg-slate-800 rounded-xl animate-pulse" />
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-slate-800 rounded w-full animate-pulse" />
                <div className="h-4 bg-slate-800 rounded w-5/6 animate-pulse" />
                <div className="h-4 bg-slate-800 rounded w-4/6 animate-pulse" />
              </div>
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="h-5 bg-slate-800 rounded w-1/2 animate-pulse" />
                <div className="h-5 bg-slate-800 rounded w-2/3 animate-pulse" />
                <div className="h-5 bg-slate-800 rounded w-3/5 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center px-4 py-16">
        <div className="bg-[#131b2e] border border-red-900/50 rounded-2xl p-8 max-w-md w-full text-center shadow-xl">
          <div className="w-14 h-14 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center text-red-500 text-2xl mx-auto mb-4">
            ✕
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Movie Not Found</h2>
          <p className="text-sm text-red-300 mb-6">
            {error || "We couldn't retrieve the details for this title."}
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-stone-900 font-semibold px-5 py-2.5 rounded-lg text-sm transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Parse genres into array
  const genres =
    movie.Genre && movie.Genre !== "N/A"
      ? movie.Genre.split(",").map((g) => g.trim())
      : [];

  // Helper for Metascore color badge
  const getMetascoreColor = (score) => {
    const num = parseInt(score, 10);
    if (isNaN(num)) return "bg-slate-700 text-slate-200 border-slate-600";
    if (num >= 61)
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
    if (num >= 40) return "bg-amber-500/20 text-amber-400 border-amber-500/40";
    return "bg-rose-500/20 text-rose-400 border-rose-500/40";
  };

  return (
    <div className="relative min-h-screen bg-[#0f172a] text-slate-100 overflow-hidden">
      {/* Ambient background backdrop glow */}
      {movie.Poster && movie.Poster !== "N/A" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-15 blur-3xl scale-125 overflow-hidden"
          style={{
            backgroundImage: `url(${movie.Poster})`,
            backgroundPosition: "center 20%",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />
      )}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0f172a]/80 to-[#0f172a] pointer-events-none" />

      {/* Main Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Back navigation */}
        <div className="mb-6 sm:mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-300 hover:text-white bg-[#131b2e]/80 hover:bg-[#131b2e] border border-slate-700/60 px-3.5 py-1.5 rounded-lg transition-all shadow-sm"
          >
            ← Back to Movies
          </Link>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Poster & Box Office */}
          <section className="md:col-span-4 flex flex-col items-center md:items-start max-w-[320px] mx-auto md:mx-0 w-full">
            
            <div className="w-full relative aspect-2/3 rounded-2xl overflow-hidden border border-slate-700/70 shadow-2xl shadow-red-950/40 bg-slate-800">
              {movie.Poster && movie.Poster !== "N/A" ? (
                <img
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-500">
                  <span className="text-5xl mb-2">🎬</span>
                  <p className="text-xs">No poster available</p>
                </div>
              )}
            </div>

            
            <button
              type="button"
              className="w-full mt-4 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-stone-950 font-semibold py-3 px-4 rounded-xl text-sm transition shadow-md cursor-pointer"
            >
              <span>♥</span>
              <span>Add to Favorites</span>
            </button>

            
            <div className="w-full mt-3 bg-[#131b2e] border border-[#1e293b] rounded-xl p-4 shadow-md flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                  Box Office
                </span>
                <span className="text-base sm:text-lg font-bold text-emerald-400">
                  {movie.BoxOffice && movie.BoxOffice !== "N/A"
                    ? movie.BoxOffice
                    : "Not Available"}
                </span>
              </div>
              <span className="text-2xl">💰</span>
            </div>
          </section>

          
          <section className="md:col-span-8 flex flex-col gap-6">
            
            <div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {movie.Title}
              </h1>

              
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-3 text-xs sm:text-sm text-slate-300">
                {movie.Year && (
                  <span className="font-semibold text-white">{movie.Year}</span>
                )}

                {movie.Rated && movie.Rated !== "N/A" && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="border border-slate-600 bg-slate-800/80 text-slate-200 font-medium px-2 py-0.5 rounded text-xs">
                      {movie.Rated}
                    </span>
                  </>
                )}

                {movie.Runtime && movie.Runtime !== "N/A" && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center gap-1">
                      <span>⏱</span>
                      {movie.Runtime}
                    </span>
                  </>
                )}

                {movie.Released && movie.Released !== "N/A" && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center gap-1">
                      <span>📅</span>
                      Released {movie.Released}
                    </span>
                  </>
                )}
              </div>
            </div>

            
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="bg-red-500/10 text-red-400 border border-red-500/30 text-xs sm:text-sm px-3 py-1 rounded-full font-medium"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              
              <div className="bg-[#131b2e] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  IMDb Rating
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-xl sm:text-2xl font-black text-amber-300">
                    ⭐{" "}
                    {movie.imdbRating && movie.imdbRating !== "N/A"
                      ? movie.imdbRating
                      : "N/A"}
                  </span>
                  <span className="text-xs text-slate-400">/ 10</span>
                </div>
              </div>

              
              <div className="bg-[#131b2e] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Metascore
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`text-base sm:text-lg font-bold px-2.5 py-0.5 rounded-md border ${getMetascoreColor(
                      movie.Metascore,
                    )}`}
                  >
                    {movie.Metascore && movie.Metascore !== "N/A"
                      ? movie.Metascore
                      : "N/A"}
                  </span>
                  <span className="text-xs text-slate-400">/ 100</span>
                </div>
              </div>

              
              <div className="col-span-2 sm:col-span-1 bg-[#131b2e] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Box Office
                </span>
                <p className="text-base sm:text-lg font-bold text-emerald-400 mt-2 truncate">
                  {movie.BoxOffice && movie.BoxOffice !== "N/A"
                    ? movie.BoxOffice
                    : "N/A"}
                </p>
              </div>
            </div>

            
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="bg-[#131b2e] border border-[#1e293b] rounded-xl p-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Critic & Community Ratings
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {movie.Ratings.map((rating) => (
                    <div
                      key={rating.Source}
                      className="bg-[#0f172a]/60 border border-slate-800 rounded-lg p-3 flex flex-col justify-between"
                    >
                      <span className="text-xs text-slate-300 font-medium">
                        {rating.Source}
                      </span>
                      <span className="text-sm font-bold text-red-300 mt-1">
                        {rating.Value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            
            <div className="bg-[#131b2e] border border-[#1e293b] rounded-xl p-5 sm:p-6 shadow-sm">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-red-400 mb-2">
                Plot Summary
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {movie.Plot && movie.Plot !== "N/A"
                  ? movie.Plot
                  : "No plot summary available for this title."}
              </p>
            </div>

            
            <div className="bg-[#131b2e] border border-[#1e293b] rounded-xl p-5 sm:p-6 divide-y divide-slate-800/80">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-red-400 pb-3">
                Cast & Crew
              </h2>

              
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold w-24 shrink-0">
                  Director
                </span>
                <span className="text-sm text-slate-100 font-medium">
                  {movie.Director && movie.Director !== "N/A"
                    ? movie.Director
                    : "Not specified"}
                </span>
              </div>

              
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold w-24 shrink-0">
                  Writer
                </span>
                <span className="text-sm text-slate-100 font-medium">
                  {movie.Writer && movie.Writer !== "N/A"
                    ? movie.Writer
                    : "Not specified"}
                </span>
              </div>

              
              <div className="pt-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold w-24 shrink-0">
                  Actors
                </span>
                <span className="text-sm text-slate-100 font-medium">
                  {movie.Actors && movie.Actors !== "N/A"
                    ? movie.Actors
                    : "Not specified"}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
