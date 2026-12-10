import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, Play, Plus } from "lucide-react";
import { allMovies } from "../data/movies";
import { requestTmdb, IMAGE_BASE_URL } from "../api/tmdb";
import { addToWatchHistory } from "../utils/watchHistory";
import ReviewSection from "../components/ReviewSection";
import VideoPlayer from "../components/VideoPlayer";
import {
  isMovieInMyList,
  toggleMyList,
} from "../utils/myListStorage";
import "./MovieDetails.css";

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

    let active = true;

    async function loadMovie() {
      setTmdbMovie(null);
      setLoadError("");
      setLoading(true);

      try {
        const languageParam = `language=${encodeURIComponent(language)}`;
        const [details, videoData] = await Promise.all([
          requestTmdb(`/movie/${id}?${languageParam}`),
          requestTmdb(`/movie/${id}/videos?${languageParam}`),
        ]);

        if (!active) return;

        const youtubeVideos = (videoData.results || []).filter(
          (video) => video.site === "YouTube" && video.key
        );

        const trailer =
          youtubeVideos.find(
            (video) => video.type === "Trailer" && video.official
          ) ||
          youtubeVideos.find((video) => video.type === "Trailer") ||
          youtubeVideos.find(
            (video) => video.type === "Teaser" && video.official
          ) ||
          youtubeVideos.find((video) => video.type === "Teaser");

        setTmdbMovie({
          id: details.id,
          title: details.title || details.original_title,
          year: details.release_date?.slice(0, 4),
          rating: Number(details.vote_average || 0).toFixed(1),
          image: details.poster_path
            ? `${IMAGE_BASE_URL}${details.poster_path}`
            : "",
          description: details.overview || "",
          genre: details.genres?.map((genre) => genre.name).join(", "),
          originalLanguage: details.original_language,
          trailerKey: trailer?.key || null,
          video: trailer?.key ? `https://youtu.be/${trailer.key}` : null,
        });
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Unable to load movie."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMovie();

    return () => {
      active = false;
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
              Play Trailer
            </button>

            <button className="details-list" onClick={handleMyList}>
              {saved ? <Check size={20} /> : <Plus size={20} />}
              {saved ? "Added to My List" : "Add to My List"}
            </button>
          </div>

          <p className="details-note">
            Trailers are provided by YouTube; full movie playback is not
            included.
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