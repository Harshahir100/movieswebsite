import { Link } from "react-router-dom";

export default function Card({ item, type = "movie" }) {
  // Simple SVG placeholder as data URI
  const placeholderImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3ENo Poster%3C/text%3E%3C/svg%3E";

  const getPosterUrl = () => {
    // Handle null, undefined, or empty string
    if (!item.poster || item.poster === null || item.poster === "") {
      console.log(`No poster for ${item.title}`);
      return placeholderImage;
    }
    
    let posterUrl = item.poster;
    
    // If it's already a full URL (http or https), use it directly
    if (posterUrl.startsWith("http://") || posterUrl.startsWith("https://")) {
      console.log(`Using full URL for ${item.title}:`, posterUrl);
      return posterUrl;
    }
    
    // If it starts with /media/, it's a relative URL from Django
    if (posterUrl.startsWith("/media/")) {
      const fullUrl = `http://127.0.0.1:8000${posterUrl}`;
      console.log(`Building URL for ${item.title}:`, fullUrl);
      return fullUrl;
    }
    
    // If it doesn't start with /, add /media/ prefix (for cases where Django returns just the path)
    if (!posterUrl.startsWith("/")) {
      const fullUrl = `http://127.0.0.1:8000/media/${posterUrl}`;
      console.log(`Adding /media/ prefix for ${item.title}:`, fullUrl);
      return fullUrl;
    }
    
    // Default: prepend the base URL
    const fullUrl = `http://127.0.0.1:8000${posterUrl}`;
    console.log(`Default URL for ${item.title}:`, fullUrl);
    return fullUrl;
  };

  const posterUrl = getPosterUrl();

  const getDetailUrl = () => {
    if (type === "tvshow") {
      return `/tvshow/${item.id}`;
    } else if (type === "kdrama") {
      return `/kdrama/${item.id}`;
    }
    return `/movie/${item.id}`;
  };

  return (
    <Link to={getDetailUrl()} className="card-link">
      <div className="card ">
        <img
          src={posterUrl}
          alt={item.title}
          onError={(e) => {
            console.error(`Failed to load poster for ${item.title}:`, e.target.src);
            // Only set placeholder if it's not already the placeholder to avoid infinite loop
            if (e.target.src !== placeholderImage) {
              e.target.src = placeholderImage;
            }
          }}
          onLoad={() => {
            console.log(`Successfully loaded poster for ${item.title}`);
          }}
        />

        <h3>{item.title}</h3>
        <p>⭐ {item.imdb_rating || "N/A"}</p>
        <p>{item.year || ""}</p>
      </div>
    </Link>
  );
}
