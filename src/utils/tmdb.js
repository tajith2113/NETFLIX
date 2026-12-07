export const IMAGE_BASE = IMAGE_BASE_URL;

export function getMovies(path, params = {}, signal) {
  return requestTmdb(path, params, signal);
}