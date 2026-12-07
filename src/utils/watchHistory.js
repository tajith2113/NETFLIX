
import { getProfileStorageKey } from "./profileStorage";

const getHistoryKey = () =>
  getProfileStorageKey("watchHistory");

export function getWatchHistory() {
  const key = getHistoryKey();

  if (!key) return [];

  try {
    const history = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

export function addToWatchHistory(movie) {
  const key = getHistoryKey();

  if (!key || !movie) return;

  const history = getWatchHistory();

  const existingMovie = history.find(
    (item) => item.id === movie.id
  );

  const updatedMovie = {
    ...movie,
    progress: existingMovie?.progress ?? 0,
    lastWatched: new Date().toISOString(),
  };

  const updatedHistory = [
    updatedMovie,
    ...history.filter((item) => item.id !== movie.id),
  ];

  localStorage.setItem(key, JSON.stringify(updatedHistory));
}

export function updateWatchProgress(id, progress) {
  const key = getHistoryKey();

  if (!key) return;

  const updatedHistory = getWatchHistory().map((movie) =>
    movie.id === id
      ? {
          ...movie,
          progress: Math.max(
            0,
            Math.min(100, Number(progress))
          ),
          lastWatched: new Date().toISOString(),
        }
      : movie
  );

  localStorage.setItem(key, JSON.stringify(updatedHistory));
}

export function removeFromWatchHistory(id) {
  const key = getHistoryKey();

  if (!key) return;

  const updatedHistory = getWatchHistory().filter(
    (movie) => movie.id !== id
  );

  localStorage.setItem(key, JSON.stringify(updatedHistory));
}

export function clearWatchHistory() {
  const key = getHistoryKey();

  if (key) {
    localStorage.removeItem(key);
  }
}
