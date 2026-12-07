
import React, { useState } from "react";
import { Play, Plus, ThumbsUp } from "lucide-react";
import { Link } from "react-router-dom";

import TrailerModal from "./TrailerModel";
import VideoPlayer from "./VideoPlayer";
import { addToWatchHistory } from "../utils/watchHistory";

function MovieCard({ movie }) {
  const [showTrailer, setShowTrailer] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <div className="movie-card">
        <img
          src={movie.image}
          alt={movie.title}
          className="movie-poster"
          loading="lazy"
        />

        <div className="movie-card-overlay">
          <div className="movie-actions">

            <button
              className="card-play"
              onClick={() => {
                addToWatchHistory(movie);
                setShowVideo(true);
              }}
              title="Play Movie"
              aria-label={`Play ${movie.title}`}
            >
              <Play size={17} fill="black" />
            </button>

            <button
              className="card-icon"
              onClick={() => setShowTrailer(true)}
              title="Watch Trailer"
              aria-label={`Watch ${movie.title} trailer`}
            >
              <span>▶</span>
            </button>

            <Link
              to={`/movie/${movie.id}`}
              className="card-icon"
              aria-label="View movie details"
            >
              <Plus size={18} />
            </Link>

          </div>

          <h3>{movie.title}</h3>

          <div className="movie-meta">
            {movie.rating && (
              <span className="movie-rating">★ {movie.rating}</span>
            )}
            {movie.year && <span>{movie.year}</span>}
          </div>

          <p>{movie.description}</p>

          <Link
            to={`/movie/${movie.id}`}
            className="view-details-link"
          >
            View Details
          </Link>
        </div>
      </div>

      {showTrailer && (
        <TrailerModal
          videoKey={movie.trailerKey}
          onClose={() => setShowTrailer(false)}
        />
      )}

      {showVideo && (
        <VideoPlayer
          movie={movie}
          onClose={() => setShowVideo(false)}
        />
      )}
    </>
  );
}

export default MovieCard;
