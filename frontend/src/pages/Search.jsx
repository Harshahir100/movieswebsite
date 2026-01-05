import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchAll } from "../api/api";
import Card from "../components/Card";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      setLoading(true);
      searchAll(query)
        .then((data) => {
          setResults(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Search error:", error);
          setLoading(false);
        });
    } else {
      setResults(null);
      setLoading(false);
    }
  }, [query]);

  if (!query) {
    return (
      <div className="search-page-container">
        <h2>Search</h2>
        <p>Enter a search query to find movies, TV shows, and K-dramas.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="search-page-container ">
        <h2>Searching for "{query}"...</h2>
      </div>
    );
  }

  const allResults = results
    ? [
        ...results.movies.map((item) => ({ ...item, contentType: "movie" })),
        ...results.tvshows.map((item) => ({ ...item, contentType: "tvshow" })),
        ...results.kdramas.map((item) => ({ ...item, contentType: "kdrama" })),
      ]
    : [];

  return (
    <div className="search-page-container">
      <h2 className="search-page-title">
        Search Results for "{query}"
      </h2>
      <p className="search-page-subtitle">
        Found {allResults.length} result{allResults.length !== 1 ? "s" : ""}
      </p>

      {allResults.length > 0 ? (
        <>
          {results.movies.length > 0 && (
            <section className="content-section">
              <h3 className="section-title">🎬 Movies ({results.movies.length})</h3>
              <div className="grid">
                {results.movies.map((item) => (
                  <Card key={`movie-${item.id}`} item={item} type="movie" />
                ))}
              </div>
            </section>
          )}

          {results.tvshows.length > 0 && (
            <section className="content-section">
              <h3 className="section-title">📺 TV Shows ({results.tvshows.length})</h3>
              <div className="grid">
                {results.tvshows.map((item) => (
                  <Card key={`tvshow-${item.id}`} item={item} type="tvshow" />
                ))}
              </div>
            </section>
          )}

          {results.kdramas.length > 0 && (
            <section className="content-section ">
              <h3 className="section-title">🇰🇷 K-Dramas ({results.kdramas.length})</h3>
              <div className="grid">
                {results.kdramas.map((item) => (
                  <Card key={`kdrama-${item.id}`} item={item} type="kdrama" />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="no-results">
          <p>No results found for "{query}"</p>
          <p className="no-results-hint">Try searching with different keywords</p>
        </div>
      )}
    </div>
  );
}

