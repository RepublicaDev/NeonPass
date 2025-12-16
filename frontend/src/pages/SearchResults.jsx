// src/pages/SearchResults.jsx
import { useEffect, useState } from "react";
import { searchEvents } from "../api";
import TicketCard from "../components/TicketCard";

export default function SearchResults({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return;
    searchEvents(query).then(setResults);
  }, [query]);

  return (
    <div style={{ padding: "40px 20px" }}>
      <h1>Resultados para: "{query}"</h1>

      {results.length === 0 && <p>Nenhum evento encontrado.</p>}

      <div style={{ display: "grid", gap: 20 }}>
        {results.map((event) => (
          <TicketCard
            key={event._id}
            title={event.title}
            location={event.location}
            date={event.date}
            price={event.price}
            type={event.type}
          />
        ))}
      </div>
    </div>
  );
}
