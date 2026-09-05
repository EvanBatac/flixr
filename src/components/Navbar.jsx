import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-[#0f172a] border-b border-slate-700 px-6 py-4 flex justify-between items-center ">
      <h1 className="text-red-300 text-2xl font-bold ">Flixr</h1>
      <div className="flex gap-6 items-center">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "bg-red-500 text-sm font-semibold px-2 py-1 rounded-lg"
              : "text-sm text-red-200 font-semibold"
          }
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "bg-red-500 text-sm font-semibold px-2 py-1 rounded-lg"
              : "text-sm text-red-200 font-semibold"
          }
          to="/favorites"
        >
          Favorites
        </NavLink>
      </div>
    </nav>
  );
}
