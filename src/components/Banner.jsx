
import React from "react";
import { Play, Info } from "lucide-react";


function Home() {
  return (
    <>
      <Navbar />

      <Banner />

      <ContinueWatching />

      <MovieBrowser />

      <div className="movie-content">
        <MovieRow
          title="Trending Now"
          movies={movies.trending}
        />

        <MovieRow
          title="Popular on Netflix"
          movies={movies.popular}
        />

        <MovieRow
          title="Top Rated Movies"
          movies={movies.topRated}
        />

        <MovieRow
          title="Action Movies"
          movies={movies.action}
        />
      </div>

      <Footer />
    </>
  );
}

function Banner() {
  return (
    <div className="banner">

      <div className="banner-content">

        <h1 className="banner-title">
          STRANGER THINGS
        </h1>

        <h3 className="banner-subtitle">
          Season 4 Now Streaming
        </h3>

        <p className="banner-description">
          When a young boy vanishes, a small town uncovers a mystery
          involving secret experiments, terrifying supernatural
          forces, and one strange little girl.
        </p>

        <div className="banner-buttons">

          <button className="play-button">
            <Play size={22} fill="black" />
            Play
          </button>

          <button className="info-button">
            <Info size={22} />
            More Info
          </button>

        </div>

      </div>

      <div className="banner-fade-bottom"></div>

    </div>
  );
}

export default Banner;
