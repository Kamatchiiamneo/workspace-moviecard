import React from "react";
import MovieCard from "./components/MovieCard";

function App() {
  const movieData = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 9,
  };

  return (
    <div>
      <h1>Movie Details</h1>
      <MovieCard movieData={movieData} />
    </div>
  );
}

export default App;
