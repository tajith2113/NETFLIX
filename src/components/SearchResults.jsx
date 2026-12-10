
import React, { useEffect, useState } from "react";

import {
  IMAGE_BASE_URL,
  requestTmdb
} from "../api/tmdb";

import "./SearchResults.css";

function SearchResults({ query }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query?.trim()) {
      setMovies([]);
      setError("");
      return;
    }

    let active = true;

    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await requestTmdb(
          `/search/movie?query=${encodeURIComponent(query.trim())}`
        );

        if (active) {
          setMovies(data.results || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchSearchResults();

    return () => {
      active = false;
    };
  }, [query]);

  if (!query?.trim()) {
    return <p className="search-message">Search for your favourite movies.</p>;
  }

  return (
    <section className="search-results">
      <h2>Search Results: {query}</h2>

      {loading && <p>Loading movies...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p>No movies found.</p>
      )}

      <div className="search-movie-grid">
        {movies.map((movie) => (
          <div className="search-movie-card" key={movie.id}>
            <img
              src={
                movie.poster_path
                  ? `${IMAGE_BASE_URL}${movie.poster_path}`
                  : "/no-poster.png"
              }
              alt={movie.title}
            />

            <h3>{movie.title}</h3>

            <p>
              ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
            </p>

            <p>{movie.release_date || "Release date unavailable"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SearchResults;
