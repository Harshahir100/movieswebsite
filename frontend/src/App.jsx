import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import TVShows from "./pages/TVShows";
import KDramas from "./pages/KDramas";
import MovieDetail from "./pages/MovieDetail";
import TVShowDetail from "./pages/TVShowDetail";
import KDramaDetail from "./pages/KDramaDetail";
import Search from "./pages/Search";
import SearchBar from "./components/SearchBar";

export default function App() {
  return (
    <Router>
      <nav className="nav">
        <div className="nav-left">
          <Link to="/" className="logo-link">
            <span className="logo-text">MoviesVega</span>
          </Link>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/tvshows">TV Shows</Link>
          <Link to="/kdramas">K-Drama</Link>
        </div>
        <div className="nav-right">
          <SearchBar />
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/tvshows" element={<TVShows />} />
        <Route path="/tvshow/:id" element={<TVShowDetail />} />
        <Route path="/kdramas" element={<KDramas />} />
        <Route path="/kdrama/:id" element={<KDramaDetail />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </Router>
  );
}
