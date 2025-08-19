import React, { useEffect, useState } from "react";
import axios from "axios";

function Horaires() {
  const [horaires, setHoraires] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/horaires")
      .then(res => setHoraires(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Programme du Magal</h2>
      <ul className="list-group">
        {horaires.map(h => (
          <li key={h.id} className="list-group-item">
            <strong>{h.titre}</strong> <br />
            {h.date} à {h.heure} - {h.lieu}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Horaires;
