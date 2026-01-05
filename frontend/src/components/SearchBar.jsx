import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { searchAll } from "../api/api";
import Card from "./Card";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (query.trim().length >= 2) {
      setLoading(true);
      const timeoutId = setTimeout(() => {
        searchAll(query)
          .then((data) => {
            setResults(data);
            setLoading(false);
            setIsOpen(true);
          })
          .catch((error) => {
            console.error("Search error:", error);
            setLoading(false);
          });
      }, 300); // Debounce search

      return () => clearTimeout(timeoutId);
    } else {
      setResults(null);
      setIsOpen(false);
    }
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setIsOpen(false);
      setQuery("");
    }
  };

  const allResults = results
    ? [
        ...results.movies.map((item) => ({ ...item, contentType: "movie" })),
        ...results.tvshows.map((item) => ({ ...item, contentType: "tvshow" })),
        ...results.kdramas.map((item) => ({ ...item, contentType: "kdrama" })),
      ]
    : [];

  return (
    <div className="search-container  " ref={searchRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search movies, TV shows, K-dramas..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (allResults.length > 0) setIsOpen(true);
          }}
          className="search-input"
        />
        <button type="submit" className="search-button">
          🔍
        </button>
      </form>

      {isOpen && query.trim().length >= 2 && (
        <div className="search-results ">
          {loading ? (
            <div className="search-loading">Searching...</div>
          ) : allResults.length > 0 ? (
            <>
              <div className="search-results-header">
                <h3>
                  Found {allResults.length} result{allResults.length !== 1 ? "s" : ""} for "{query}"
                </h3>
                <button
                  onClick={() => {
                    navigate(`/search?q=${encodeURIComponent(query)}`);
                    setIsOpen(false);
                  }}
                  className="view-all-results-btn"
                >
                  View All →
                </button>
              </div>
              <div className="search-results-grid ">
                {allResults.slice(0, 6).map((item) => (
                  <Card 
                    key={`${item.contentType}-${item.id}`}
                    item={item}
                    type={item.contentType}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="search-no-results">
              No results found for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}

