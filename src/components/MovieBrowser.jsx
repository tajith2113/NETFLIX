
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { allMovies } from "../data/movies";

function MovieBrowser() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const genres = [
    "All",
    "Action",
    "Comedy",
    "Drama",
    "Horror",
    "Romance",
    "Thriller",
    "Sci-Fi",
    "Adventure",
    "Fantasy",
    "Crime",
  ];

  let filteredMovies = allMovies.filter((movie) => {
    return (
      selectedGenre === "All" ||
      movie.genre === selectedGenre
    );
  });

  if (sortBy === "rating") {
    filteredMovies.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "year") {
    filteredMovies.sort((a, b) => b.year - a.year);
  } else if (sortBy === "title") {
    filteredMovies.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  const resetFilters = () => {
    setSelectedGenre("All");
    setSortBy("default");
  };

  return (
    <section className="movie-browser">
      <div className="browser-heading">
        <div>
          <h2>Explore Movies</h2>
          <p>Discover your favorite movies</p>
        </div>

        <button
          className="reset-button"
          onClick={resetFilters}
        >
          Reset Filters
        </button>
      </div>

      <div className="browser-controls">
        <div className="genre-filters">
          {genres.map((genre) => (
            <button
              key={genre}
              className={
                selectedGenre === genre
                  ? "genre-button active"
                  : "genre-button"
              }
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="sort-container">
          <label htmlFor="movie-sort">Sort by:</label>

          <select
            id="movie-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="rating">Highest Rating</option>
            <option value="year">Newest First</option>
            <option value="title">Movie Name</option>
          </select>
        </div>
      </div>

      <p className="movie-count">
        Showing {filteredMovies.length} movies
      </p>

      {filteredMovies.length > 0 ? (
        <div className="browser-grid">
          {filteredMovies.map((movie) => (
            <Link
              to={`/movie/${movie.id}`}
              className="browser-card"
              key={movie.id}
            >
              <img
                src={movie.image}
                alt={movie.title}
                loading="lazy"
              />

              <div className="browser-card-info">
                <h3>{movie.title}</h3>

                <div className="browser-meta">
                  <span>★ {movie.rating}</span>
                  <span>{movie.year}</span>
                </div>

                <span className="browser-genre">
                  {movie.genre}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="browser-empty">
          <h3>No movies found</h3>
          <p>Try selecting another genre.</p>
        </div>
      )}
    </section>
  );
}

export default MovieBrowser;
