import React, { useState } from "react";
function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const handleSearch = () => {
    if (query.trim()) onSearch(query);
  };
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for a movie, series, or episode..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>SEARCH</button>
    </div>
  );
}
export default SearchBar;