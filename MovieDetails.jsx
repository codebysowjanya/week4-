import React from "react";
function MovieDetails({ movie, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <img src={movie.Poster} alt={movie.Title} />
        <div>
          <h2>{movie.Title}</h2>
          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>IMDB:</b> {movie.imdbRating}</p>
          <p><b>Plot:</b> {movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}
export default MovieDetails;