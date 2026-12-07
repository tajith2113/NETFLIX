
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import {
  getMyList,
  removeFromMyList,
} from "../utils/myListStorage";

function MyList() {
  const [myList, setMyList] = useState([]);

  useEffect(() => {
    setMyList(getMyList());
  }, []);

  const handleRemove = (movieId) => {
    const updatedList = removeFromMyList(movieId);
    setMyList(updatedList);
  };

  return (
    <main className="my-list-page">
      <h1>My List</h1>
      <p>Your saved movies</p>

      {myList.length > 0 ? (
        <div className="search-grid">
          {myList.map((movie) => (
            <div className="search-movie-card" key={movie.id}>
              <Link to={`/movie/${movie.id}`}>
                <img src={movie.image} alt={movie.title} />

                <div className="search-movie-info">
                  <h3>{movie.title}</h3>
                  <p>★ {movie.rating} | {movie.year}</p>
                </div>
              </Link>

              <button
                className="remove-button"
                onClick={() => handleRemove(movie.id)}
                aria-label={`Remove ${movie.title}`}
              >
                <Trash2 size={17} /> Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-list">
          <h2>Your list is empty</h2>
          <p>Save movies to see them here.</p>
          <Link to="/browse" className="browse-button">
            Browse Movies
          </Link>
        </div>
      )}
    </main>
  );
}

export default MyList;
