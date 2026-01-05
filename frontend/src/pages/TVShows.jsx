import { useEffect, useState } from "react";
import { getTVShows } from "../api/api";
import Card from "../components/Card";

export default function TVShows() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getTVShows().then(setData);
  }, []);

  return (
    <>
      <h2>TV Shows</h2>
      <div className="grid">
        {data.map(item => (
          <Card key={item.id} item={item} type="tvshow" />
        ))}
      </div>
    </>
  );
}
