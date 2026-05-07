import React from "react";
import type { Movie } from "../types/movie";
import { CardItem } from "./CardItem";

// Interfaz para las props del Grid
interface GridResultadosProps {
  movies: Movie[];
}

export const GridResultados: React.FC<GridResultadosProps> = ({ movies }) => {
  // Verificación simple para cuando no hay resultados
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
        // Uso de identificador único (ID) proveniente de los datos como key
        <CardItem key={movie.imdbID} movie={movie} />
      ))}
    </main>
  );
};
