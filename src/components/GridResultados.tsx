import React from "react";
import type { Movie } from "../types/movie";
import { CardItem } from "./CardItem";

interface GridResultadosProps {
  movies: Movie[];
}

export const GridResultados: React.FC<GridResultadosProps> = ({ movies }) => {
  if (movies.length === 0) {
    return (
      <p style={{ textAlign: "center" }}>
        No se encontraron películas. Intentá con otra búsqueda.
      </p>
    );
  }

  return (
    <main
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {movies.map((movie) => (
        <CardItem key={movie.imdbID} movie={movie} />
      ))}
    </main>
  );
};
