import { useState } from "react";

export default function Home() {
  const [activeGenre, setActiveGenre] = useState("All");

  const genres = ["All", "Trending", "Sci-Fi", "Action", "Thriller", "Drama"];
  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4">
      <h1 className="text-white font-extrabold text-4xl md:text-6xl text-center">
        Explore the <span className="text-red-500">Infinite</span> Reel.
      </h1>
      <p className="text-red-200 text-xs text-center max-w-sm ">
        Discover millions of movies, explore verified community ratings, and
        curate your personal cinematic collection in high fidelity.
      </p>

      <form className="flex justify-between gap-2 bg-[#131b2e] border border-[#334155] px-3 py-2 rounded-lg min-w-lg">
        <input
          className="flex-1 text-red-200 text-sm outline-none focus:ring-0"
          type="text"
          placeholder="Search for any movie..."
        />
        <button className="text-stone-900 bg-red-500 text-xs px-3 py-1 rounded-lg font-semibold hover:bg-red-300 cursor-pointer">
          Search
        </button>
      </form>
      <div className="flex justify-center items-center gap-4">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setActiveGenre(genre)}
            className={`text-xs px-4 py-0.5 rounded-lg cursor-pointer border ${
              activeGenre === genre
                ? "bg-red-500 text-stone-900 border-red-500"
                : "bg-[#131b2e] text-red-200 border-[#334155] hover:bg-[#334155]"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}
