import React, { useState } from "react";
function MovieCard({ movie, onSelect, onFavorite, isFav }) {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="card">
      <img
        src={movie.Poster}
        alt={movie.Title}
        onClick={() => onSelect(movie.imdbID)}
        onError={() => setShow(false)}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <button
        className="fav-btn"
        onClick={() => onFavorite(movie)}>
        {isFav ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
export default MovieCard;