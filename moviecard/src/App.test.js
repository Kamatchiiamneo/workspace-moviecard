import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";
import MovieCard from "./components/MovieCard";

describe("MovieCard Component", function () {
  const hitMovie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 9,
  };

  const averageMovie = {
    title: "Some Movie",
    director: "John Doe",
    year: 2015,
    rating: 6,
  };

  it("renders movie title correctly", function () {
    render(<MovieCard movieData={hitMovie} />);
    expect(screen.getByText("Inception")).toBeInTheDocument();
  });

  it("renders director correctly", function () {
    render(<MovieCard movieData={hitMovie} />);
    expect(screen.getByText("Director: Christopher Nolan")).toBeInTheDocument();
  });

  it("renders release year correctly", function () {
    render(<MovieCard movieData={hitMovie} />);
    expect(screen.getByText("Release Year: 2010")).toBeInTheDocument();
  });

  it("renders rating correctly", function () {
    render(<MovieCard movieData={hitMovie} />);
    expect(screen.getByText("Rating: 9/10")).toBeInTheDocument();
  });

  it("renders rating category correctly based on rating", function () {
    render(<MovieCard movieData={averageMovie} />);
    expect(screen.getByText("Average 🎬")).toBeInTheDocument();
  });
});

describe("App Component", function () {
  beforeEach(function () {
    render(<App />);
  });

  it("renders App header correctly", function () {
    expect(screen.getByText("Movie Details")).toBeInTheDocument();
  });

  it("renders MovieCard inside App", function () {
    expect(screen.getByText("Inception")).toBeInTheDocument();
  });
});
