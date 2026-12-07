
import React, { useEffect, useState } from "react";
import { Star, Trash2 } from "lucide-react";
import { getActiveProfile } from "../utils/profileStorage";
import {
  getReviews,
  saveReview,
  deleteReview,
} from "../utils/reviewStorage";

function ReviewSection({ movieId }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);

  const activeProfile = getActiveProfile();

  useEffect(() => {
    const movieReviews = getReviews(movieId);
    setReviews(movieReviews);

    const myReview = movieReviews.find(
      (review) => review.profileId === activeProfile?.id
    );

    if (myReview) {
      setRating(myReview.rating);
      setComment(myReview.comment);
    } else {
      setRating(0);
      setComment("");
    }
  }, [movieId, activeProfile?.id]);

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  const myReview = reviews.find(
    (review) => review.profileId === activeProfile?.id
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!rating) {
      alert("Please select a star rating.");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a review.");
      return;
    }

    const updatedReviews = saveReview(movieId, rating, comment);
    setReviews(updatedReviews);
    setEditing(false);
  };

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete your review?")) {
      return;
    }

    const updatedReviews = deleteReview(movieId);
    setReviews(updatedReviews);
    setRating(0);
    setComment("");
    setEditing(false);
  };

  return (
    <section className="review-section">
      <div className="review-heading">
        <h2>Ratings & Reviews</h2>
        <div className="average-rating">
          <Star size={22} fill="#f5c518" color="#f5c518" />
          <strong>{averageRating}</strong>
          <span>({reviews.length} reviews)</span>
        </div>
      </div>

      <form className="review-form" onSubmit={handleSubmit}>
        <h3>{myReview && !editing ? "Your Review" : "Write a Review"}</h3>

        <p className="review-label">Your rating</p>
        <div className="star-selector">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              type="button"
              key={value}
              className="rating-star"
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} out of 5`}
            >
              <Star
                size={30}
                fill={value <= rating ? "#f5c518" : "transparent"}
                color={value <= rating ? "#f5c518" : "#888"}
              />
            </button>
          ))}
          <span>{rating ? `${rating}/5` : "Select rating"}</span>
        </div>

        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Share your thoughts about this movie..."
          rows="4"
          maxLength="500"
          required
        />

        <div className="review-form-footer">
          <span>{comment.length}/500</span>
          <div className="review-form-actions">
            {myReview && !editing ? (
              <>
                <button
                  type="button"
                  className="edit-review-button"
                  onClick={() => setEditing(true)}
                >
                  Edit Review
                </button>
                <button
                  type="button"
                  className="delete-review-button"
                  onClick={handleDelete}
                >
                  <Trash2 size={16} /> Delete
                </button>
              </>
            ) : (
              <>
                {editing && (
                  <button
                    type="button"
                    className="edit-review-button"
                    onClick={() => {
                      setRating(myReview.rating);
                      setComment(myReview.comment);
                      setEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                )}
                <button type="submit" className="submit-review-button">
                  {editing ? "Update Review" : "Submit Review"}
                </button>
              </>
            )}
          </div>
        </div>
      </form>

      <div className="reviews-list">
        <h3>What people are saying</h3>

        {reviews.length === 0 ? (
          <p className="no-reviews">
            No reviews yet. Be the first to review this movie!
          </p>
        ) : (
          reviews.map((review) => (
            <article className="review-card" key={review.profileId}>
              <div className="review-user">
                <div className="review-avatar">
                  {review.profileName?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <strong>{review.profileName}</strong>
                  <div className="review-stars">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>
                </div>
              </div>

              <p>{review.comment}</p>
              <small>
                {new Date(review.updatedAt).toLocaleDateString()}
              </small>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default ReviewSection;
