import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Szukaj filmu..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button type="submit">Szukaj</button>
    </form>
  );
}