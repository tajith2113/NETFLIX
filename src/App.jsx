
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";
import MovieBrowser from "./components/MovieBrowser";
import ContinueWatching from "./components/ContinueWatching";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Search from "./pages/Search";
import MovieDetails from "./pages/MovieDetails";
import MyList from "./pages/MyList";
import ProfileSelector from "./pages/ProfileSelector";

import { getActiveProfile } from "./utils/profileStorage";
import { movies } from "./data/movies";

import "./App.css";

function RequireProfile({ children }) {
  const location = useLocation();
  const activeProfile = getActiveProfile();

  if (!activeProfile) {
    return (
      <Navigate
        to="/"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}

function Home() {
  return (
    <>
      <Navbar />
      <Banner />

      <ContinueWatching />
      <MovieBrowser />

      <div className="movie-content">
        <MovieRow title="Trending Now" movies={movies.trending} />
        <MovieRow title="Popular on Netflix" movies={movies.popular} />
        <MovieRow title="Top Rated Movies" movies={movies.topRated} />
        <MovieRow title="Action Movies" movies={movies.action} />
        <MovieRow title="Stranger Things" movies={[movies.action.find((movie) => movie.id === 24)].filter(Boolean)} />
      </div>

      <Footer />
    </>
  );
}

function ProtectedPage({ children }) {
  return (
    <RequireProfile>
      <>
        <Navbar />
        {children}
        <Footer />
      </>
    </RequireProfile>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProfileSelector />} />
      <Route path="/profiles" element={<ProfileSelector />} />

      <Route
        path="/browse"
        element={
          <RequireProfile>
            <Home />
          </RequireProfile>
        }
      />

      <Route
        path="/login"
        element={<><Login /></>}
      />

      <Route
        path="/signup"
        element={<><Signup /></>}
      />

      <Route
        path="/search"
        element={
          <ProtectedPage>
            <Search />
          </ProtectedPage>
        }
      />

      <Route
        path="/movie/tmdb/:id"
        element={
          <ProtectedPage>
            <MovieDetails fromTmdb />
          </ProtectedPage>
        }
      />

      <Route
        path="/movie/:id"
        element={
          <ProtectedPage>
            <MovieDetails />
          </ProtectedPage>
        }
      />

      <Route
        path="/my-list"
        element={
          <ProtectedPage>
            <MyList />
          </ProtectedPage>
        }
      />

      <Route path="/tv-shows" element={<Navigate to="/browse" replace />} />
      <Route path="/movies" element={<Navigate to="/browse" replace />} />
      <Route path="/new-popular" element={<Navigate to="/browse" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
