// src/pages/TicketsList.jsx
import React, { useEffect, useState } from "react";
import { getEvents } from "../api";

export default function TicketsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(setEvents).catch(console.error);
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 24 }}>
        Ingressos Disponíveis
      </h1>

      <div style={{ display: "grid", gap: 20 }}>
        {events.map((ev) => (
          <div
            key={ev.id}
            style={{
              background: "rgba(255,255,255,0.06)",
              padding: 20,
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <h2>{ev.title}</h2>
            <p>{ev.description}</p>
            <a href={`/tickets/${ev.id}`}>Comprar ingresso</a>
          </div>
        ))}
      </div>
    </div>
  );
}
