
import { getActiveProfile } from "./profileStorage";

const REVIEWS_KEY = "netflixMovieReviews";

function readAllReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function writeAllReviews(reviews) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
}

export function getReviews(movieId) {
  const allReviews = readAllReviews();
  const reviews = allReviews[String(movieId)];
  return Array.isArray(reviews) ? reviews : [];
}

export function saveReview(movieId, rating, comment) {
  const profile = getActiveProfile();

  if (!profile || !movieId || !rating || !comment.trim()) {
    return getReviews(movieId);
  }

  const allReviews = readAllReviews();
  const movieKey = String(movieId);
  const movieReviews = Array.isArray(allReviews[movieKey])
    ? allReviews[movieKey]
    : [];

  const existingReview = movieReviews.find(
    (review) => review.profileId === profile.id
  );

  const updatedReview = {
    profileId: profile.id,
    profileName: profile.name,
    rating: Number(rating),
    comment: comment.trim(),
    updatedAt: new Date().toISOString(),
  };

  const updatedReviews = existingReview
    ? movieReviews.map((review) =>
        review.profileId === profile.id ? updatedReview : review
      )
    : [updatedReview, ...movieReviews];

  allReviews[movieKey] = updatedReviews;
  writeAllReviews(allReviews);

  return updatedReviews;
}

export function deleteReview(movieId) {
  const profile = getActiveProfile();
  if (!profile) return getReviews(movieId);

  const allReviews = readAllReviews();
  const movieKey = String(movieId);

  allReviews[movieKey] = (allReviews[movieKey] || []).filter(
    (review) => review.profileId !== profile.id
  );

  writeAllReviews(allReviews);
  return allReviews[movieKey];
}
