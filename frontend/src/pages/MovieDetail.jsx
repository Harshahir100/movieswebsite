import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovie } from "../api/api";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getMovie(id)
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Movie not found");
        setLoading(false);
        console.error("Error fetching movie:", err);
      });
  }, [id]);

  const getPosterUrl = () => {
    if (!movie?.poster) {
      return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";
    }

    if (
      movie.poster.startsWith("http://") ||
      movie.poster.startsWith("https://")
    ) {
      return movie.poster;
    }

    if (movie.poster.startsWith("/media/")) {
      return `http://127.0.0.1:8000${movie.poster}`;
    }

    if (!movie.poster.startsWith("/")) {
      return `http://127.0.0.1:8000/media/${movie.poster}`;
    }

    return `http://127.0.0.1:8000${movie.poster}`;
  };

  const getScreenshotUrl = (screenshot) => {
    if (!screenshot) {
      return null;
    }

    if (screenshot.startsWith("http://") || screenshot.startsWith("https://")) {
      return screenshot;
    }

    if (screenshot.startsWith("/media/")) {
      return `http://127.0.0.1:8000${screenshot}`;
    }

    if (!screenshot.startsWith("/")) {
      return `http://127.0.0.1:8000/media/${screenshot}`;
    }

    return `http://127.0.0.1:8000${screenshot}`;
  };

  if (loading) {
    return <div className="movie-detail-container">Loading...</div>;
  }

  if (error || !movie) {
    return (
      <div className="movie-detail-container">
        <p>{error || "Movie not found"}</p>
        <button onClick={() => navigate("/")}>Back to Movies</button>
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      <button onClick={() => navigate("/")} className="back-button">
        ← Back to Movies
      </button>

      <div className="movie-detail-card">
        <div className="movie-poster-section">
          <img
            src={getPosterUrl()}
            alt={movie.title}
            className="movie-poster-large"
            onError={(e) => {
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>

        <div className="movie-info-section">
          <h1 className="movie-title">{movie.title}</h1>
          

          <div className="movie-meta">
                      <div className="movie-details-grid">
            {movie.genre && (
              <div>
                <strong>Genres:</strong> {movie.genre}
              </div>
            )}
            {movie.original_language && (
              <div>
                <strong>Languages:</strong> {movie.original_language}
              </div>
            )}
            {movie.language && (
              <div>
                <strong>Available in:</strong> {movie.language}
              </div>
            )}
            {movie.imdb_rating && (
              <div>
                <strong>IMDb Rating:</strong> ⭐ {movie.imdb_rating}
              </div>
            )}
              {movie.duration && (
              <div>
                <strong>duration:</strong> {movie.duration}
              </div>
            )}
            {movie.year && (
              <div>
                <strong>year:</strong> {movie.year}
              </div>
            )}

           {movie.description && (
              <div>
                <strong>description:</strong> {movie.description}
              </div>
            )}
        </div>
          </div>

        
        </div>
      </div>
      <div className="movie-details-list">
            <h3 className="details-heading">Movie Details:</h3>
            <ul>
              <li>
                <strong>Full Name:</strong> {movie.title}
              </li>
              <li>
                <strong>Language:</strong>{" "}
                {movie.language || movie.original_language || "N/A"}
              </li>
              <li>
                <strong>Released Year:</strong> {movie.year || "N/A"}
              </li>
              <li>
                <strong>Quality:</strong>{" "}
                {[
                  movie.quality_1080p && movie.download_link_1080p
                    ? "1080p"
                    : null,
                  movie.quality_720p && movie.download_link_720p
                    ? "720p"
                    : null,
                  movie.quality_480p && movie.download_link_480p
                    ? "480p"
                    : null,
                  movie.quality_360p && movie.download_link_360p
                    ? "360p"
                    : null,
                ]
                  .filter(Boolean)
                  .join(" | ") || "N/A"}
              </li>
              {movie.genre && (
                <li>
                  <strong>Genres:</strong> {movie.genre}
                </li>
              )}
              <li>
                <strong>Format:</strong> MKV
              </li>
              <li>
                <strong>Subtitle:</strong> N/A
              </li>
              
            </ul>
          </div>

          {/* Screenshots Section */}
          {(movie.screenshot1 || movie.screenshot2) && (
            <div className="screenshots-section">
              <h3 className="screenshots-heading">Screenshots</h3>
              <div className="screenshots-grid">
                {movie.screenshot1 && (
                  <div className="screenshot-item">
                    <img
                      src={getScreenshotUrl(movie.screenshot1)}
                      alt={`${movie.title} Screenshot 1`}
                      className="screenshot-image"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    
                  </div>
                )}
                {movie.screenshot2 && (
                  <div className="screenshot-item">
                    <img
                      src={getScreenshotUrl(movie.screenshot2)}
                      alt={`${movie.title} Screenshot 2`}
                      className="screenshot-image"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="download-section">
            <h3 className="download-heading">Download Links</h3>
            
            <div className="download-links">
              {movie.download_link_1080p && (
                <a
                  href={movie.download_link_1080p}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-link"
                >
                  Download {movie.quality_1080p || "1080p"}
                </a>
              )}
              {movie.download_link_720p && (
                <a
                  href={movie.download_link_720p}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-link"
                >
                  Download {movie.quality_720p || "720p"}
                </a>
              )}
              {movie.download_link_480p && (
                <a
                  href={movie.download_link_480p}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-link"
                >
                  Download {movie.quality_480p || "480p"}
                </a>
              )}
              {movie.download_link_360p && (
                <a
                  href={movie.download_link_360p}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-link"
                >
                  Download {movie.quality_360p || "360p"}
                </a>
                
              )}
            </div>
          </div>
          

    </div>
  );
}

