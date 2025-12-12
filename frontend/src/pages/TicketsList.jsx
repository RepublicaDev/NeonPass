import React from "react";
import Layout from "../components/Layout";


import { useEffect, useState } from "react";
import { getEvents } from "../api";

export default function TicketsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => { 
    getEvents().then(setEvents).catch(console.error);
  }, []);

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-6 text-gold">Ingressos Disponíveis</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="bg-darkLight border border-gold/30 rounded-lg shadow-gold p-5"
          >
            <h2 className="text-2xl font-bold mb-2 text-gold">{ev.title}</h2>
            <p className="text-goldLight mb-4">{ev.description}</p>
            <a
              href={`/ticket/${ev.id}`}
              className="bg-gold text-dark px-4 py-2 rounded hover:bg-goldDark font-bold"
            >
              Comprar ingresso
            </a>
          </div>
        ))}
      </div>
    </Layout>
  );
}
