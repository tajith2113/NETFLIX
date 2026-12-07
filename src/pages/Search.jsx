
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
// import { getPosterUrl } from "../utils/tmdb";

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
  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        let data;

        if (query.trim()) {
          data = await getMovies("/search/movie", {
            query: query.trim(),
            page,
            include_adult: false,
          });
        } else if (language) {
          data = await getMovies("/discover/movie", {
            with_original_language: language,
            sort_by: "popularity.desc",
            page,
            include_adult: false,
          });
        } else {
          data = await getMovies(category.endpoint, { page });
        }

        if (!cancelled) {
          setMovies((previous) =>
            page === 1
              ? data.results || []
              : [...previous, ...(data.results || [])]
          );
          setTotalPages(data.total_pages || 1);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load movies.");
          if (page === 1) setMovies([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMovies();

    return () => {
      cancelled = true;
    };
  }, [category, query, language, page]);

  const changeCategory = (item) => {
    setCategory(item);
    setQuery("");
    setLanguage("");
    setPage(1);
  };

  const changeQuery = (value) => {
    setQuery(value);
    setLanguage("");
    setPage(1);
  };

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

      <div className="online-search-box">
        <SearchIcon size={23} />
        <input
          type="search"
          value={query}
          onChange={(event) => changeQuery(event.target.value)}
          placeholder="Search any movie..."
        />
      </div>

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

      <div className="browser-results-heading">
        <h2>
          {query
            ? `Search results for "${query}"`
            : language
              ? `${languages.find((item) => item.value === language)?.label} Movies`
              : category.label}
        </h2>
        <span>{movies.length} movies loaded</span>
      </div>

      {error && (
        <div className="browser-error">
          <h3>Movie browser couldn't load</h3>
          <p>{error}</p>
          <p>
            Check your TMDB key in .env.local and restart the Vite server.
          </p>
        </div>
      )}

      {movies.length > 0 && (
        <div className="online-movie-grid">
          {movies.map((movie) => (
            <Link
              to={`/movie/${movie.id}`}
              className="online-movie-card"
              key={movie.id}
            >
              <img
                src={
                  movie.poster_path
                    ? `${IMAGE_BASE}${movie.poster_path}`
                    : "https://placehold.co/500x750/222/white?text=No+Poster"
                }
                alt={movie.title || movie.name}
                loading="lazy"
              />

              <div className="online-movie-info">
                <h3>{movie.title || movie.name}</h3>
                <p>
                  ★ {movie.vote_average?.toFixed(1) || "N/A"}
                  {" · "}
                  {(movie.release_date || "").slice(0, 4) || "Year unknown"}
                </p>
                <span>
                  {movie.original_language?.toUpperCase() || "Unknown language"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {loading && <p className="browser-loading">Loading movies...</p>}

      {!loading && !error && movies.length === 0 && (
        <p className="browser-empty">No movies found. Try another search.</p>
      )}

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
