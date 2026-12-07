
import React, { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  X,
} from "lucide-react";
import { updateWatchProgress } from "../utils/watchHistory";

function getYouTubeVideoId(url) {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, "");
    let videoId = null;

    if (hostname === "youtu.be") {
      videoId = parsedUrl.pathname.split("/")[1];
    } else if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      videoId =
        parsedUrl.searchParams.get("v") ||
        parsedUrl.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1];
    }

    return videoId && /^[\w-]{11}$/.test(videoId)
      ? videoId
      : null;
  } catch {
    return null;
  }
}

function VideoPlayer({ movie, onClose }) {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const lastSavedProgress = useRef(-1);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState("");
  const youtubeVideoId = getYouTubeVideoId(movie.video);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const updateProgress = () => {
      if (video.duration) {
        const nextProgress =
          (video.currentTime / video.duration) * 100;
        setProgress(nextProgress);

        const roundedProgress = Math.floor(nextProgress);
        if (
          roundedProgress !== lastSavedProgress.current &&
          (roundedProgress === 100 ||
            roundedProgress % 5 === 0)
        ) {
          lastSavedProgress.current = roundedProgress;
          updateWatchProgress(movie.id, roundedProgress);
        }
      }
    };

    const updateDuration = () => {
      setDuration(video.duration || 0);
      if (video.duration && movie.progress > 0 && movie.progress < 100) {
        video.currentTime =
          (movie.progress / 100) * video.duration;
        setProgress(movie.progress);
      }
    };

    const handleEnded = () => {
      setPlaying(false);
      setProgress(100);
      updateWatchProgress(movie.id, 100);
    };

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("loadedmetadata", updateDuration);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
      video.removeEventListener("loadedmetadata", updateDuration);
      video.removeEventListener("ended", handleEnded);
    };
  }, [movie.id, movie.progress]);

  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setPlaying(true);
        setPlaybackError("");
      } catch (error) {
        setPlaying(false);
        setPlaybackError(
          error instanceof Error
            ? error.message
            : "The video could not be played."
        );
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const handleSeek = (event) => {
    const video = videoRef.current;

    if (!video || !video.duration) return;

    const newTime =
      (Number(event.target.value) / 100) * video.duration;

    video.currentTime = newTime;
    setProgress(Number(event.target.value));
    updateWatchProgress(movie.id, Number(event.target.value));
  };

  const toggleMute = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = () => {
    if (!playerRef.current) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      playerRef.current.requestFullscreen?.();
    }
  };

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "00:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div
      className="video-player-backdrop"
      onClick={onClose}
    >
      <div
        className="video-player"
        ref={playerRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="video-close"
          onClick={onClose}
          aria-label="Close video player"
        >
          <X size={25} />
        </button>

        {youtubeVideoId ? (
          <iframe
            className="main-video"
            src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1&controls=1&rel=0`}
            title={movie.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : movie.video ? (
          <video
            ref={videoRef}
            className="main-video"
            src={movie.video}
            controls={false}
            playsInline
            onClick={togglePlay}
            onError={() =>
              setPlaybackError(
                "The video file could not be loaded. Check that the URL points to a playable video."
              )
            }
          />
        ) : (
          <div className="video-unavailable">
            <h2>Video unavailable</h2>
            <p>Add a direct video URL or YouTube link to this movie in movies.js.</p>
          </div>
        )}

        {playbackError && (
          <p className="video-playback-error" role="alert">
            {playbackError}
          </p>
        )}

        {movie.video && !youtubeVideoId && (
          <div className="video-controls">
            <button
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <Pause size={25} />
              ) : (
                <Play size={25} fill="white" />
              )}
            </button>

            <span className="video-time">
              {formatTime(videoRef.current?.currentTime || 0)}
            </span>

            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleSeek}
              className="video-progress"
              aria-label="Video progress"
            />

            <span className="video-time">
              {formatTime(duration)}
            </span>

            <button
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? (
                <VolumeX size={23} />
              ) : (
                <Volume2 size={23} />
              )}
            </button>

            <button
              onClick={toggleFullscreen}
              aria-label="Fullscreen"
            >
              <Maximize size={23} />
            </button>
          </div>
        )}

        <div className="video-title">
          <span>{movie.title}</span>
          {youtubeVideoId && (
            <a
              href={`https://www.youtube.com/watch?v=${youtubeVideoId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
