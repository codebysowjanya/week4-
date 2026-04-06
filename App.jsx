import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import "./App.css";
function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const API_KEY = "4f3e01ce";
  const searchMovies = async (query) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
      );
      const data = await res.json();
      if (data.Response === "True") {
        const filtered = data.Search.filter(
          (movie) =>
            movie.Poster &&
            movie.Poster !== "N/A" &&
            movie.Poster.startsWith("https://")
        );
        setMovies(filtered);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const getMovieDetails = async (id) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      );
      const data = await res.json();
      setSelectedMovie(data);
    } catch (error) {
      console.log("Error fetching details:", error);
    }
  };
  const toggleFavorite = (movie) => {
    const exists = favorites.find((m) => m.imdbID === movie.imdbID);
    if (exists) {
      setFavorites(favorites.filter((m) => m.imdbID !== movie.imdbID));
    } else {
      setFavorites([...favorites, movie]);
    }
  };
  useEffect(() => {
    searchMovies("avengers");
  }, []);
  return (
    <div className="app">
      <div className="hero">
        <h1 className="logo">
          CINE<span>SEEK</span>
        </h1>
        <p className="tagline">
          DISCOVER • EXPLORE • EXPERIENCE
        </p>
        <div className="search-box">
          <SearchBar onSearch={searchMovies} />
        </div>
      </div>
      {favorites.length > 0 && (
        <>
          <h2>⭐ Favorites</h2>
          <div className="grid">
            {favorites.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onSelect={getMovieDetails}
                onFavorite={toggleFavorite}
                isFav={true}
              />
            ))}
          </div>
        </>
      )}
      <h2>🔥 Movies</h2>
      <div className="grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onSelect={getMovieDetails}
              onFavorite={toggleFavorite}
              isFav={favorites.some((m) => m.imdbID === movie.imdbID)}
            />
          ))
        ) : (
          <p className="empty-msg">
            🔍 Search for movies like Avengers, Batman...
          </p>
        )}
      </div>
      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
export default App;