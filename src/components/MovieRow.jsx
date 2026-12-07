
import React from "react";
import MovieCard from "./MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

function MovieRow({ title, movies }) {

  const scroll = (direction) => {
    const row = document.getElementById(
      title.replace(/\s+/g, "-")
    );

    if (row) {
      row.scrollBy({
        left: direction === "left" ? -700 : 700,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="movie-section">

      <h2 className="row-title">{title}</h2>

      <div className="movie-row-container">

        <button
          className="scroll-button left"
          onClick={() => scroll("left")}
          aria-label={`Scroll ${title} left`}
        >
          <ChevronLeft size={30} />
        </button>

        <div
          className="movie-row"
          id={title.replace(/\s+/g, "-")}
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>

        <button
          className="scroll-button right"
          onClick={() => scroll("right")}
          aria-label={`Scroll ${title} right`}
        >
          <ChevronRight size={30} />
        </button>

      </div>

    </section>
  );
}

export default MovieRow;
