import { useEffect, useState } from "react";
import { getMovies, getTVShows, getKDramas } from "../api/api";
import Card from "../components/Card";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [tvShows, setTVShows] = useState([]);
  const [kdramas, setKDramas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMovies(), getTVShows(), getKDramas()])
      .then(([moviesData, tvShowsData, kdramasData]) => {
        setMovies(moviesData);
        setTVShows(tvShowsData);
        setKDramas(kdramasData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="home-container">Loading...</div>;
  }

  const allContent = [
    ...movies.map(item => ({ ...item, contentType: 'movie' })),
    ...tvShows.map(item => ({ ...item, contentType: 'tvshow' })),
    ...kdramas.map(item => ({ ...item, contentType: 'kdrama' }))
  ].sort((a, b) => {
    const dateA = a.created_at ? new Date(a.created_at) : new Date(0);
    const dateB = b.created_at ? new Date(b.created_at) : new Date(0);
    return dateB - dateA;
  });

  return (
    <div className="home-container">
      <div className="content-sections">
                  <section className="content-section">
            <h2 className="section-title">🔥 All Latest Content</h2>
            <div className="grid">
              {allContent.map(item => (
                <Card 
                  key={`${item.contentType}-${item.id}`} 
                  item={item} 
                  type={item.contentType} 
                />
              ))}
             </div>
           </section>
            {movies.length > 0 && (
              <section className="content-section">
                <h2 className="section-title">🎬 Latest Movies</h2>
                <div className="grid">
                  {movies.slice(0, 6).map(item => (
                    <Card key={`movie-${item.id}`} item={item} type="movie" />
                  ))}
                </div>
                {movies.length > 6 && (
                  <a href="/movies" className="view-all-link">View All Movies →</a>
                )}
              </section>
            )}

            {tvShows.length > 0 && (
              <section className="content-section">
                <h2 className="section-title">📺 Latest TV Shows</h2>
                <div className="grid">
                  {tvShows.slice(0, 6).map(item => (
                    <Card key={`tvshow-${item.id}`} item={item} type="tvshow" />
                  ))}
                </div>
                {tvShows.length > 6 && (
                  <a href="/tvshows" className="view-all-link">View All TV Shows →</a>
                )}
              </section>
            )}

            {kdramas.length > 0 && (
              <section className="content-section">
                <h2 className="section-title">🇰🇷 Latest K-Dramas</h2>
                <div className="grid">
                  {kdramas.slice(0, 6).map(item => (
                    <Card key={`kdrama-${item.id}`} item={item} type="kdrama" />
                  ))}
                </div>
                {kdramas.length > 6 && (
                  <a href="/kdramas" className="view-all-link">View All K-Dramas →</a>
                )}
              </section>
            )}
          </div>

          {/* <section className="content-section">
            <h2 className="section-title">🔥 All Latest Content</h2>
            <div className="grid">
              {allContent.map(item => (
                <Card 
                  key={`${item.contentType}-${item.id}`} 
                  item={item} 
                  type={item.contentType} 
                />
              ))}
             </div>
           </section> */}
     </div>
   );
 }

