
import { getProfileStorageKey } from "./profileStorage";

const getListKey = () =>
  getProfileStorageKey("myList");

export function getMyList() {
  const key = getListKey();

  if (!key) return [];

  try {
    const list = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function isMovieInMyList(movieId) {
  return getMyList().some(
    (movie) => movie.id === Number(movieId)
  );
}

export function toggleMyList(movie) {
  const key = getListKey();

  if (!key || !movie) return getMyList();

  const list = getMyList();

  const exists = list.some(
    (item) => item.id === movie.id
  );

  const updatedList = exists
    ? list.filter((item) => item.id !== movie.id)
    : [...list, movie];

  localStorage.setItem(key, JSON.stringify(updatedList));

  return updatedList;
}

export function removeFromMyList(movieId) {
  const key = getListKey();

  if (!key) return [];

  const updatedList = getMyList().filter(
    (movie) => movie.id !== Number(movieId)
  );

  localStorage.setItem(key, JSON.stringify(updatedList));

  return updatedList;
}
