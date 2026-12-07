export const IMG_URL = IMAGE_BASE_URL;

export async function searchMulti(query, page, signal) {
  const data = await requestTmdb(
    "/search/multi",
    { query, page, include_adult: false },
    signal
  );

  return {
    results: data.results || [],
    totalPages: data.total_pages || 0,
  };
}