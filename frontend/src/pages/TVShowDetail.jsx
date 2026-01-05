import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTVShow } from "../api/api";

export default function TVShowDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tvshow, setTVShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTVShow(id)
      .then((data) => {
        setTVShow(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("TV Show not found");
        setLoading(false);
        console.error("Error fetching TV show:", err);
      });
  }, [id]);

  const getPosterUrl = () => {
    if (!tvshow?.poster) {
      return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";
    }

    if (
      tvshow.poster.startsWith("http://") ||
      tvshow.poster.startsWith("https://")
    ) {
      return tvshow.poster;
    }

    if (tvshow.poster.startsWith("/media/")) {
      return `http://127.0.0.1:8000${tvshow.poster}`;
    }

    if (!tvshow.poster.startsWith("/")) {
      return `http://127.0.0.1:8000/media/${tvshow.poster}`;
    }

    return `http://127.0.0.1:8000${tvshow.poster}`;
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

  if (error || !tvshow) {
    return (
      <div className="movie-detail-container">
        <p>{error || "TV Show not found"}</p>
        <button onClick={() => navigate("/tvshows")}>Back to TV Shows</button>
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      <button onClick={() => navigate("/tvshows")} className="back-button">
        ← Back to TV Shows
      </button>

      <div className="movie-detail-card">
        <div className="movie-poster-section">
          <img
            src={getPosterUrl()}
            alt={tvshow.title}
            className="movie-poster-large"
            onError={(e) => {
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>

        <div className="movie-info-section">
          <h1 className="movie-title">{tvshow.title}</h1>

          <div className="movie-meta">
            <div className="movie-details-grid">
              {tvshow.genre && (
                <div>
                  <strong>Genres:</strong> {tvshow.genre}
                </div>
              )}
              {tvshow.original_language && (
                <div>
                  <strong>Languages:</strong> {tvshow.original_language}
                </div>
              )}
              {tvshow.language && (
                <div>
                  <strong>Available in:</strong> {tvshow.language}
                </div>
              )}
              {tvshow.imdb_rating && (
                <div>
                  <strong>IMDb Rating:</strong> ⭐ {tvshow.imdb_rating}
                </div>
              )}
              {tvshow.total_seasons && (
                <div>
                  <strong>Total Seasons:</strong> {tvshow.total_seasons}
                </div>
              )}
              {tvshow.year && (
                <div>
                  <strong>Year:</strong> {tvshow.year}
                </div>
              )}

              {tvshow.description && (
                <div>
                  <strong>Description:</strong> {tvshow.description}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Screenshots Section */}
      {(tvshow.screenshot1 || tvshow.screenshot2) && (
        <div className="screenshots-section">
          <h3 className="screenshots-heading">Screenshots</h3>
          <div className="screenshots-grid">
            {tvshow.screenshot1 && (
              <div className="screenshot-item">
                <img
                  src={getScreenshotUrl(tvshow.screenshot1)}
                  alt={`${tvshow.title} Screenshot 1`}
                  className="screenshot-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            )}
            {tvshow.screenshot2 && (
              <div className="screenshot-item">
                <img
                  src={getScreenshotUrl(tvshow.screenshot2)}
                  alt={`${tvshow.title} Screenshot 2`}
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
        <h3 className="details-heading">TV Show Details:</h3>
        <ul>
          <li>
            <strong>Full Name:</strong> {tvshow.title}
          </li>
          <li>
            <strong>Language:</strong>{" "}
            {tvshow.language || tvshow.original_language || "N/A"}
          </li>
          <li>
            <strong>Released Year:</strong> {tvshow.year || "N/A"}
          </li>
          <li>
            <strong>Total Seasons:</strong> {tvshow.total_seasons || "N/A"}
          </li>
          <li>
            <strong>Quality:</strong>{" "}
            {[
              tvshow.quality_1080p && tvshow.download_link_1080p
                ? "1080p"
                : null,
              tvshow.quality_720p && tvshow.download_link_720p ? "720p" : null,
              tvshow.quality_480p && tvshow.download_link_480p ? "480p" : null,
              tvshow.quality_360p && tvshow.download_link_360p ? "360p" : null,
            ]
              .filter(Boolean)
              .join(" | ") || "N/A"}
          </li>
          {tvshow.genre && (
            <li>
              <strong>Genres:</strong> {tvshow.genre}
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
          {tvshow.download_link_1080p && (
            <a
              href={tvshow.download_link_1080p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {tvshow.quality_1080p || "1080p"}
            </a>
          )}
          {tvshow.download_link_720p && (
            <a
              href={tvshow.download_link_720p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {tvshow.quality_720p || "720p"}
            </a>
          )}
          {tvshow.download_link_480p && (
            <a
              href={tvshow.download_link_480p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {tvshow.quality_480p || "480p"}
            </a>
          )}
          {tvshow.download_link_360p && (
            <a
              href={tvshow.download_link_360p}
              target="_blank"
              rel="noopener noreferrer"
              className="download-link"
            >
              Download {tvshow.quality_360p || "360p"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
