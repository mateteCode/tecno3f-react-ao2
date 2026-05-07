// src/components/SearchBar.tsx
import type { ChangeEvent, SubmitEvent } from "react";

interface SearchBarProps {
  searchTerm: string;
  onInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSearch: (e: SubmitEvent<HTMLFormElement>) => void;
}

export const SearchBar = ({
  searchTerm,
  onInputChange,
  onSearch,
}: SearchBarProps) => {
  return (
    <form onSubmit={onSearch} className="search-bar">
      <input
        type="text"
        value={searchTerm}
        onChange={onInputChange}
        placeholder="Buscar películas..."
      />
      <button type="submit">Buscar</button>
    </form>
  );
};
