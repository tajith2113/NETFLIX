import React, { useEffect, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { Play, Plus, Check, ArrowLeft } from "lucide-react";
import { allMovies } from "../data/movies";
import { addToWatchHistory } from "../utils/watchHistory";
import ReviewSection from "../components/ReviewSection";
import VideoPlayer from "../components/VideoPlayer";
import {
  isMovieInMyList,
  toggleMyList,
} from "../utils/myListStorage";
// import { fetchMovieDetails, getPosterUrl } from "../utils/tmdb";

function MovieDetails({ fromTmdb = false }) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const language = searchParams.get("language") || "en-US";
  const [tmdbMovie, setTmdbMovie] = useState(null);
  const [loading, setLoading] = useState(fromTmdb);
  const [loadError, setLoadError] = useState("");
  const [saved, setSaved] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const localMovie = fromTmdb
    ? null
    : allMovies.find((item) => item.id === Number(id));
  const movie = fromTmdb ? tmdbMovie : localMovie;

  useEffect(() => {
    if (!fromTmdb) return undefined;

    const controller = new AbortController();
    let active = true;

    setTmdbMovie(null);
    setLoadError("");
    setLoading(true);

    fetchMovieDetails(id, language, controller.signal)
      .then((data) => {
        if (!active) return;

        setTmdbMovie({
          id: data.id,
          title: data.title || data.original_title,
          year: data.release_date?.slice(0, 4),
          rating: Number(data.vote_average || 0).toFixed(1),
          image: getPosterUrl(data.poster_path),
          description: data.overview,
          genre: data.genres?.map((genre) => genre.name).join(", "),
          originalLanguage: data.original_language,
        });
      })
      .catch((requestError) => {
        if (active && requestError.name !== "AbortError") {
          setLoadError(requestError.message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [fromTmdb, id, language]);

  useEffect(() => {
    if (!movie) return;

    setSaved(isMovieInMyList(movie.id));
    addToWatchHistory(movie);
  }, [movie]);

  const handleMyList = () => {
    if (!movie) return;

    const updatedList = toggleMyList(movie);
    setSaved(updatedList.some((item) => item.id === movie.id));
  };

  if (fromTmdb && loading) {
    return (
      <div className="not-found" role="status">
        <h1>Loading movie details...</h1>
      </div>
    );
  }

  if (fromTmdb && loadError) {
    return (
      <div className="not-found" role="alert">
        <h1>Could not load movie details</h1>
        <p>{loadError}</p>
        <Link to="/search">Back to Search</Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="not-found">
        <h1>Movie Not Found</h1>
        <Link to="/browse">Go Home</Link>
      </div>
    );
  }

  return (
    <>
    <div
      className="details-page"
      style={{
        backgroundImage: `
          linear-gradient(
            to right,
            rgba(0, 0, 0, 0.98),
            rgba(0, 0, 0, 0.65),
            rgba(0, 0, 0, 0.35)
          ),
          url(${movie.image})
        `,
      }}
    >
      <ReviewSection movieId={movie.id} />
      <div className="details-content">
        <Link to="/browse" className="back-button">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <h1>{movie.title}</h1>

        <div className="details-meta">
          {movie.rating && <span>★ {movie.rating}/10</span>}
          {movie.year && <span>{movie.year}</span>}
          <span>Movie</span>
        </div>

        <p className="details-description">{movie.description}</p>

        <div className="details-buttons">
          <button
            className="details-play"
            onClick={() => setShowVideo(true)}
          >
            <Play size={20} fill="black" />
            Play
          </button>

          <button className="details-list" onClick={handleMyList}>
            {saved ? <Check size={20} /> : <Plus size={20} />}
            {saved ? "Added to My List" : "Add to My List"}
          </button>
        </div>

        <p className="details-note">
          Explore this movie in your Netflix Clone.
        </p>
      </div>
    </div>

    {showVideo && (
      <VideoPlayer
        movie={movie}
        onClose={() => setShowVideo(false)}
      />
    )}
    </>
  );
}

export default MovieDetails;