import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import type { Movie, OMDBResponse } from "./types/movie";
import { Header } from "./components/Header";
import { CustomFooter } from "./components/Footer";
import { GridResultados } from "./components/GridResultados";

function App() {
  const initialSearchTerm = "Star Wars";
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearchTerm);

  const fetchMovies = async (query: string) => {
    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
    const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL;

    if (!query.trim()) return;

    try {
      const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
      const data: OMDBResponse = await response.json();
      if (data.Response === "True" && data.Search) {
        setMovies(data.Search);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies(initialSearchTerm);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    fetchMovies(searchTerm);
  };

  return (
    <div className="app-container">
      <Header title="OMDb Movie Explorer" />

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="Buscar películas..."
        />
        <button type="submit">Buscar</button>
      </form>

      {/* Renderizar GridResultados pasando 'movies' como prop */}
      <GridResultados movies={movies} />

      <CustomFooter />
    </div>
  );
}

export default App;
