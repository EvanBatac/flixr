import { useState } from "react";
import MovieCard from "../components/MovieCard";
const dummyMovies = [
  {
    imdbID: "tt0111161",
    Title: "The Shawshank Redemption",
    Year: "1994",
    Rating: "8.8",
    Genre: "Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NiYyLTg3YzItOTc1MDI0NjQzODExXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0068646",
    Title: "The Godfather",
    Year: "1972",
    Rating: "8.8",
    Genre: "Crime, Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0468569",
    Title: "The Dark Knight",
    Year: "2008",
    Rating: "8.8",
    Genre: "Action, Crime, Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0050083",
    Title: "12 Angry Men",
    Year: "1957",
    Rating: "8.8",
    Genre: "Crime, Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVkNC00NzQ0LTg0MjAtYTJlMjFhNGUxZDFmXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0108052",
    Title: "Schindler's List",
    Year: "1993",
    Rating: "8.8",
    Genre: "Biography, Drama, History",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDE4OTExODYtYjVkOS00NjkxLThjZTItYzhkZGQ3NzgxNWIyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0167260",
    Title: "The Lord of the Rings",
    Year: "2003",
    Rating: "8.8",
    Genre: "Action, Adventure, Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzA5ZDJhZWMtOGQ4OC00MjM0LTk2MTUtN2M0NGZiZWRkOWVkXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0137523",
    Title: "Fight Club",
    Year: "1999",
    Rating: "8.8",
    Genre: "Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0109830",
    Title: "Forrest Gump",
    Year: "1994",
    Rating: "8.8",
    Genre: "Drama, Romance",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Zzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
  },
];
export default function Home() {
  const [activeGenre, setActiveGenre] = useState("All");

  const genres = ["All", "Trending", "Sci-Fi", "Action", "Thriller", "Drama"];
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
        onSubmit={(e) => e.preventDefault()}
        className="w-full max-w-md sm:max-w-xl flex items-center gap-2 bg-[#131b2e] border border-[#334155] p-1.5 sm:p-2 rounded-xl focus-within:border-red-500/80 transition-all shadow-lg"
      >
        <input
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

      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 max-w-full px-2">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setActiveGenre(genre)}
            className={`text-xs sm:text-sm px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full cursor-pointer border transition-all duration-200 font-medium ${
              activeGenre === genre
                ? "bg-red-500 text-stone-900 border-red-500 shadow-sm shadow-red-500/30"
                : "bg-[#131b2e] text-red-200/90 border-[#334155] hover:bg-[#1e293b] hover:border-slate-500"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5 md:gap-6 pb-12">
        {dummyMovies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
