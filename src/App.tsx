import { useState, useEffect } from "react";
import type { Movie, OMDBResponse } from "./types/movie";

import { Header } from "./components/CustomHeader";
import { CustomFooter } from "./components/CustomFooter";
import { GridResultados } from "./components/GridResultados";
import { SearchBar } from "./components/SearchBar";

function App() {
  const initialSearchTerm = "Star Wars";
  const [movies, setMovies] = useState<Movie[]>([]);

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
      console.error("Error al cargar las películas:", error);
    }
  };

  const handleSearchBar = async (query: string) => {
    await fetchMovies(query);
  };

  useEffect(() => {
    const loadMovies = async () => fetchMovies(initialSearchTerm);

    loadMovies();
  }, []);

  return (
    <div className="app-container">
      <Header title="Explorador de Pelis" />

      <SearchBar
        initialSearchTerm={initialSearchTerm}
        onQuery={handleSearchBar}
      />

      <GridResultados movies={movies} />

      <CustomFooter />
    </div>
  );
}

export default App;
