import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getKDrama } from "../api/api";

export default function KDramaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [kdrama, setKDrama] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getKDrama(id)
      .then((data) => {
        setKDrama(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("K-Drama not found");
        setLoading(false);
        console.error("Error fetching K-Drama:", err);
      });
  }, [id]);

  const getPosterUrl = () => {
    if (!kdrama?.poster) {
      return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";
    }

    if (
      kdrama.poster.startsWith("http://") ||
      kdrama.poster.startsWith("https://")
    ) {
      return kdrama.poster;
    }

    if (kdrama.poster.startsWith("/media/")) {
      return `http://127.0.0.1:8000${kdrama.poster}`;
    }

    if (!kdrama.poster.startsWith("/")) {
      return `http://127.0.0.1:8000/media/${kdrama.poster}`;
    }

    return `http://127.0.0.1:8000${kdrama.poster}`;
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

  if (error || !kdrama) {
    return (
      <div className="movie-detail-container">
        <p>{error || "K-Drama not found"}</p>
        <button onClick={() => navigate("/kdramas")}>Back to K-Dramas</button>
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      <button onClick={() => navigate("/kdramas")} className="back-button">
        ← Back to K-Dramas
      </button>

      <div className="movie-detail-card">
        <div className="movie-poster-section">
          <img
            src={getPosterUrl()}
            alt={kdrama.title}
            className="movie-poster-large"
            onError={(e) => {
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>

        <div className="movie-info-section">
          <h1 className="movie-title">{kdrama.title}</h1>

          <div className="movie-meta">
            <div className="movie-details-grid">
              {kdrama.content_type && (
                <div>
                  <strong>Type:</strong> {kdrama.content_type === "movie" ? "Movie" : "TV Show"}
                </div>
              )}
              {kdrama.genre && (
                <div>
                  <strong>Genres:</strong> {kdrama.genre}
                </div>
              )}
              {kdrama.original_language && (
                <div>
                  <strong>Original Language:</strong> {kdrama.original_language}
                </div>
              )}
              {kdrama.language && (
                <div>
                  <strong>Available in:</strong> {kdrama.language}
                </div>
              )}
              {kdrama.imdb_rating && (
                <div>
                  <strong>IMDb Rating:</strong> ⭐ {kdrama.imdb_rating}
                </div>
              )}
              {kdrama.total_seasons && kdrama.content_type === "series" && (
                <div>
                  <strong>Total Seasons:</strong> {kdrama.total_seasons}
                </div>
              )}
              {kdrama.duration && (
                <div>
                  <strong>Duration:</strong> {kdrama.duration}
                </div>
              )}
              {kdrama.year && (
                <div>
                  <strong>Year:</strong> {kdrama.year}
                </div>
              )}

              {kdrama.description && (
                <div>
                  <strong>Description:</strong> {kdrama.description}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Screenshots Section */}
      {(kdrama.screenshot1 || kdrama.screenshot2) && (
        <div className="screenshots-section">
          <h3 className="screenshots-heading">Screenshots</h3>
          <div className="screenshots-grid">
            {kdrama.screenshot1 && (
              <div className="screenshot-item">
                <img
                  src={getScreenshotUrl(kdrama.screenshot1)}
                  alt={`${kdrama.title} Screenshot 1`}
                  className="screenshot-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            )}
            {kdrama.screenshot2 && (
              <div className="screenshot-item">
                <img
                  src={getScreenshotUrl(kdrama.screenshot2)}
                  alt={`${kdrama.title} Screenshot 2`}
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

      <div className="movie-details-list">
        <h3 className="details-heading">K-Drama Details:</h3>
        <ul>
          <li>
            <strong>Full Name:</strong> {kdrama.title}
          </li>
          <li>
            <strong>Content Type:</strong> {kdrama.content_type === "movie" ? "Movie" : "TV Show"}
          </li>
          <li>
            <strong>Language:</strong>{" "}
            {kdrama.language || kdrama.original_language || "Korean"}
          </li>
          <li>
            <strong>Released Year:</strong> {kdrama.year || "N/A"}
          </li>
          {kdrama.content_type === "series" && (
            <li>
              <strong>Total Seasons:</strong> {kdrama.total_seasons || "N/A"}
            </li>
          )}
          <li>
            <strong>Quality:</strong>{" "}
            {[
              kdrama.quality_1080p && kdrama.download_link_1080p
                ? "1080p"
                : null,
              kdrama.quality_720p && kdrama.download_link_720p ? "720p" : null,
              kdrama.quality_480p && kdrama.download_link_480p ? "480p" : null,
              kdrama.quality_360p && kdrama.download_link_360p ? "360p" : null,
            ]
              .filter(Boolean)
              .join(" | ") || "N/A"}
          </li>
          {kdrama.genre && (
            <li>
              <strong>Genres:</strong> {kdrama.genre}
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
      <div className="download-section">
        <h3 className="download-heading">Download Links</h3>
        <div className="download-links">
          {kdrama.download_link_1080p && (
            <a
              href={kdrama.download_link_1080p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {kdrama.quality_1080p || "1080p"}
            </a>
          )}
          {kdrama.download_link_720p && (
            <a
              href={kdrama.download_link_720p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {kdrama.quality_720p || "720p"}
            </a>
          )}
          {kdrama.download_link_480p && (
            <a
              href={kdrama.download_link_480p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {kdrama.quality_480p || "480p"}
            </a>
          )}
          {kdrama.download_link_360p && (
            <a
              href={kdrama.download_link_360p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {kdrama.quality_360p || "360p"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

