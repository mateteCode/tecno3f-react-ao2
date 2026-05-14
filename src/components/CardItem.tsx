import { useState } from "react";
import type { Movie } from "../types/movie";

interface CardItemProps {
  movie: Movie;
}

export const CardItem = ({ movie }: CardItemProps) => {
  const initialPoster =
    movie.Poster !== "N/A" ? movie.Poster : "/no_poster.png";
  const [posterSrc, setPosterSrc] = useState<string>(initialPoster);

  const handleError = () => {
    setPosterSrc("/no_poster.png");
  };

  return (
    <div className="card">
      <img src={posterSrc} alt={movie.Title} onError={handleError} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
};
