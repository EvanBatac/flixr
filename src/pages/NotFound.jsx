import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16 text-center overflow-hidden">
      
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center">
        {/* Film Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold uppercase tracking-wider mb-6">
          <span>🎬</span>
          <span>Scene Missing</span>
        </div>

        
        <div className="relative select-none">
          <h1 className="text-8xl sm:text-9xl font-black tracking-tight text-white/90">
            4<span className="text-red-500">0</span>4
          </h1>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-linear-to-r from-transparent via-red-500 to-transparent rounded-full" />
        </div>

        
        <h2 className="text-xl sm:text-3xl font-extrabold text-white mt-8 tracking-tight">
          Lost on the Cutting Room Floor
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed max-w-md">
          The reel you’re searching for doesn't exist, was renamed, or has been
          archived from the theater.
        </p>

        
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-stone-950 font-semibold px-5 py-2.5 rounded-xl text-sm transition shadow-lg shadow-red-500/20 active:scale-95 cursor-pointer"
          >
            <span>←</span>
            <span>Back to Movies</span>
          </Link>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 bg-[#131b2e] hover:bg-[#1e293b] text-slate-300 hover:text-white border border-slate-700 font-semibold px-5 py-2.5 rounded-xl text-sm transition active:scale-95 cursor-pointer"
          >
            Previous Page
          </button>
        </div>

        
        <div className="mt-12 pt-6 border-t border-slate-800/80 w-full flex items-center justify-center gap-6 text-xs text-slate-500">
          <Link to="/" className="hover:text-red-400 transition">
            Home
          </Link>
          <span>•</span>
          <Link to="/favorites" className="hover:text-red-400 transition">
            Favorites
          </Link>
        </div>
      </div>
    </div>
  );
}
