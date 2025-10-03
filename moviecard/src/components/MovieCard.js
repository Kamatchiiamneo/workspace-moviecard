import React from "react";

const MovieCard = ({ movieData }) => {
  const ratingCategory = movieData.rating >= 8 ? "Hit ⭐" : "Average 🎬";

  return (
    <div>
      <h2>{movieData.title}</h2>
      <p>Director: {movieData.director}</p>
      <p>Release Year: {movieData.year}</p>
      <p>Rating: {movieData.rating}/10</p>
      <p>{ratingCategory}</p>
    </div>
  );
};

export default MovieCard;
