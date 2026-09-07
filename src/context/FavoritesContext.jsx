/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (e) {
      console.error("Failed to save favorites to localStorage", e);
    }
  }, [favorites]);

  function addFavorite(movie) {
    if (!movie || !movie.imdbID) return;

    setFavorites((prev) => {
      if (prev.some((item) => item.imdbID === movie.imdbID)) {
        return prev;
      }

      return [...prev, movie];
    });
  }

  function removeFavorite(id) {
    if (!id) return;
    setFavorites((prev) =>
      prev.filter((movie) => movie.imdbID !== id)
    );
  }

  function isFavorite(id) {
    if (!id) return false;
    return favorites.some((movie) => movie.imdbID === id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}