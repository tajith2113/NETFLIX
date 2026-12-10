
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";

import { requestTmdb, IMAGE_BASE_URL } from "../api/tmdb";
// import "./Search.css";

const categories = [
  { label: "Trending", endpoint: "/trending/movie/week" },
  { label: "Popular", endpoint: "/movie/popular" },
  { label: "Top Rated", endpoint: "/movie/top_rated" },
  { label: "Now Playing", endpoint: "/movie/now_playing" },
];

const languages = [
  { label: "All Languages", value: "" },
  { label: "English", value: "en" },
  { label: "Tamil", value: "ta" },
  { label: "Telugu", value: "te" },
  { label: "Kannada", value: "kn" },
  { label: "Hindi", value: "hi" },
  { label: "Malayalam", value: "ml" },
];

function Search() {
  const [searchParams] = useSearchParams();

  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState(
    () => searchParams.get("q") || ""
  );
  const [language, setLanguage] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Update search when URL query changes
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setLanguage("");
    setPage(1);
  }, [searchParams]);

  // Fetch movies from TMDB
  useEffect(() => {
    let cancelled = false;

    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        let endpoint;

        if (query.trim()) {
          endpoint =
            `/search/movie?query=${encodeURIComponent(query.trim())}` +
            `&page=${page}&include_adult=false`;
        } else if (language) {
          endpoint =
            `/discover/movie?with_original_language=${language}` +
            `&sort_by=popularity.desc&page=${page}`;
        } else {
          endpoint = `${category.endpoint}?page=${page}`;
        }

        const data = await requestTmdb(endpoint);

        if (!cancelled) {
          setMovies((previous) =>
            page === 1
              ? data.results || []
              : [...previous, ...(data.results || [])]
          );

          setTotalPages(Math.min(data.total_pages || 1, 500));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load movies.");

          if (page === 1) {
            setMovies([]);
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      cancelled = true;
    };
  }, [category, query, language, page]);

  // Change category
  const changeCategory = (item) => {
    setCategory(item);
    setQuery("");
    setLanguage("");
    setPage(1);
  };

  // Search movies
  const changeQuery = (value) => {
    setQuery(value);
    setLanguage("");
    setPage(1);
  };

  // Filter by language
  const changeLanguage = (value) => {
    setLanguage(value);
    setQuery("");
    setPage(1);
  };

  return (
    <main className="online-search-page">
      <h1>Explore Movies</h1>

      <p className="browser-subtitle">
        Discover movies from around the world
      </p>

      {/* Search box */}
      <div className="online-search-box">
        <SearchIcon size={23} />

        <input
          type="search"
          value={query}
          onChange={(event) => changeQuery(event.target.value)}
          placeholder="Search any movie..."
        />
      </div>

      {/* Categories and language filter */}
      <div className="movie-browser-controls">
        <div className="movie-category-tabs">
          {categories.map((item) => (
            <button
              key={item.label}
              className={
                category.label === item.label && !query && !language
                  ? "active"
                  : ""
              }
              onClick={() => changeCategory(item)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <select
          value={language}
          onChange={(event) => changeLanguage(event.target.value)}
          aria-label="Filter by original language"
        >
          {languages.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results heading */}
      <div className="browser-results-heading">
        <h2>
          {query
            ? `Search results for "${query}"`
            : language
              ? `${
                  languages.find((item) => item.value === language)?.label
                } Movies`
              : category.label}
        </h2>

        <span>{movies.length} movies loaded</span>
      </div>

      {/* Error */}
      {error && (
        <div className="browser-error">
          <h3>Movie browser couldn't load</h3>
          <p>{error}</p>
          <p>
            Check your TMDB API key in .env.local and restart Vite.
          </p>
        </div>
      )}

      {/* Movie grid */}
      {movies.length > 0 && (
        <div className="online-movie-grid">
          {movies.map((movie) => (
            <Link
              to={`/movie/tmdb/${movie.id}`}
              className="online-movie-card"
              key={movie.id}
            >
              <img
                src={
                  movie.poster_path
                    ? `${IMAGE_BASE_URL}${movie.poster_path}`
                    : "https://placehold.co/500x750/222/white?text=No+Poster"
                }
                alt={movie.title || movie.name || "Movie poster"}
                loading="lazy"
              />

              <div className="online-movie-info">
                <h3>{movie.title || movie.name}</h3>

                <p>
                  ★ {movie.vote_average?.toFixed(1) || "N/A"}
                  {" · "}
                  {(movie.release_date || "").slice(0, 4) ||
                    "Year unknown"}
                </p>

                <span>
                  {movie.original_language?.toUpperCase() ||
                    "Unknown language"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <p className="browser-loading">Loading movies...</p>
      )}

      {/* Empty results */}
      {!loading && !error && movies.length === 0 && (
        <p className="browser-empty">
          No movies found. Try another search.
        </p>
      )}

      {/* Load more */}
      {!error && page < totalPages && (
        <button
          className="load-more-button"
          onClick={() => setPage((current) => current + 1)}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load More Movies"}
        </button>
      )}
    </main>
  );
}

export default Search;
