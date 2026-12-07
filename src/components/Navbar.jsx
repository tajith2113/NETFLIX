
import React, { useState } from "react";
import { Search, Bell, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getActiveProfile } from "../utils/profileStorage";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const activeProfile = getActiveProfile();

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="navbar-left">

        <Link to="/" className="logo">
          NETFLIX
        </Link>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/tv-shows">TV Shows</Link></li>
          <li><Link to="/movies">Movies</Link></li>
          <li><Link to="/new-popular">New & Popular</Link></li>
          <li><Link to="/my-list">My List</Link></li>
        </ul>

      </div>

      <div className="navbar-right">

        {searchOpen && (
          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </form>
        )}

        <Search
          size={22}
          className="nav-icon"
          onClick={() => {
            if (searchOpen && query.trim()) {
              navigate(`/search?q=${encodeURIComponent(query)}`);
              setSearchOpen(false);
            } else {
              setSearchOpen(!searchOpen);
            }
          }}
        />

        <span className="kids">Kids</span>

        <Bell size={22} className="nav-icon" />

        <Link to="/login" className="profile">
          <img
            src="https://placehold.co/40x40/555/fff?text=A"
            alt="Profile"
          />
          <ChevronDown size={16} />
        </Link>

<Link to="/profiles" className="profile">
  <span className="navbar-profile-avatar">
    {JSON.parse(
      localStorage.getItem("netflixProfiles") || "[]"
    ).find(
      (item) =>
        item.id === localStorage.getItem("netflixActiveProfile")
    )?.avatar || "😀"}
  </span>

  <span className="switch-profile-text">
    Switch Profile
  </span>
</Link>
{/* <Link to="/browse" className="logo">NETFLIX</Link> */}
<Link to="/profiles" className="profile">
  <span className="navbar-profile-avatar">
    {activeProfile?.avatar || "😀"}
  </span>
  <span className="switch-profile-text">
    Switch Profile
  </span>
</Link>


      </div>

    </nav>
  );
}

export default Navbar;
