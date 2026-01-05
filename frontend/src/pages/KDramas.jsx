import { useEffect, useState } from "react";
import { getKDramas } from "../api/api";
import Card from "../components/Card";

export default function KDramas() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getKDramas().then(setData);
  }, []);

  return (
    <>
      <h2>K-Dramas</h2>
      <div className="grid">
        {data.map(item => (
          <Card key={item.id} item={item} type="kdrama" />
        ))}
      </div>
    </>
  );
}
