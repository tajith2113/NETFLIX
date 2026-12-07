
import React, { useEffect, useState } from "react";
import { X, Play } from "lucide-react";
import VideoPlayer from "./VideoPlayer";

import {
  getWatchHistory,
  updateWatchProgress,
  removeFromWatchHistory,
  clearWatchHistory,
} from "../utils/watchHistory";

function ContinueWatching() {
  const [history, setHistory] = useState([]);
  const [playingMovie, setPlayingMovie] = useState(null);

  const loadHistory = () => {
    setHistory(getWatchHistory());
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleProgress = (id, value) => {
    updateWatchProgress(id, value);
    loadHistory();
  };

  const handleRemove = (id) => {
    removeFromWatchHistory(id);
    loadHistory();
  };

  const handleClearAll = () => {
    if (window.confirm("Clear your entire watch history?")) {
      clearWatchHistory();
      loadHistory();
    }
  };

  if (history.length === 0) {
    return (
      <section className="continue-section">
        <h2>Continue Watching</h2>
        <div className="history-empty">
          <Play size={35} />
          <h3>No watch history yet</h3>
          <p>Open a movie's details page to add it here.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="continue-section">
      <div className="continue-heading">
        <div>
          <h2>Continue Watching</h2>
          <p>Pick up where you left off</p>
        </div>

        <button
          className="clear-history-button"
          onClick={handleClearAll}
        >
          Clear History
        </button>
      </div>

      <div className="continue-grid">
        {history.map((movie) => (
          <div className="continue-card" key={movie.id}>
            <button
              type="button"
              className="continue-poster-link"
              onClick={() => setPlayingMovie(movie)}
              aria-label={`Play ${movie.title}`}
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="continue-poster"
              />

              <span className="continue-play">
                <Play size={24} fill="white" />
              </span>
            </button>

            <button
              className="remove-history-button"
              onClick={() => handleRemove(movie.id)}
              aria-label={`Remove ${movie.title} from watch history`}
              title="Remove from history"
            >
              <X size={17} />
            </button>

            <div className="continue-info">
              <h3>{movie.title}</h3>

              <div className="continue-meta">
                <span>{movie.year}</span>
                <span>{movie.progress}% watched</span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${movie.progress}%`,
                  }}
                />
              </div>

              <label className="progress-label">
                Update watch progress
              </label>

              <input
                type="range"
                min="0"
                max="100"
                value={movie.progress}
                onChange={(e) =>
                  handleProgress(movie.id, e.target.value)
                }
                className="progress-slider"
                aria-label={`${movie.title} watch progress`}
              />

              <button
                className="mark-watched-button"
                onClick={() => handleProgress(movie.id, 100)}
              >
                Mark as Watched
              </button>
            </div>
          </div>
        ))}
      </div>

      {playingMovie && (
        <VideoPlayer
          movie={playingMovie}
          onClose={() => setPlayingMovie(null)}
        />
      )}
    </section>
  );
}

export default ContinueWatching;
