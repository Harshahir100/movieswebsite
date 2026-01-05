import { useEffect, useState } from "react";
import { getMovies } from "../api/api";
import Card from "../components/Card";

export default function Movies() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getMovies()
      .then((movies) => {
        console.log("Movies data:", movies);
        // Log poster URLs for debugging
        movies.forEach((movie) => {
          console.log(`${movie.title} - Poster:`, movie.poster);
        });
        setData(movies);
      })
      .catch((error) => {
        console.error("Error fetching movies:", error);
      });
  }, []);

  return (
    <>
      <h2>Movies</h2>
      <div className="grid">
        {data.map(item => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
