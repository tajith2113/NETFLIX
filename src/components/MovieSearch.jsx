
import React, { useState } from "react";
import { searchMovies, IMAGE_URL } from "../api/tmdb";
// import "./MovieSearch.css";
import "./MovieList.css"; // Import the MovieList styles for consistent styling

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    try {
      setLoading(true);
      const data = await searchMovies(query);
      setMovies(data.results || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <p>Searching movies...</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            {movie.poster_path && (
              <img
                src={`${IMAGE_URL}${movie.poster_path}`}
                alt={movie.title}
              />
            )}
            <h3>{movie.title}</h3>
            <p>⭐ {movie.vote_average?.toFixed(1)}</p>
          </div>
        ))}
      </div>

      {!loading && query && movies.length === 0 && (
        <p>No movies found.</p>
      )}
    </div>
  );
}

export default MovieSearch;
