import React from "react";
import Layout from "../components/Layout";

import { useState, useEffect } from "react"
import { searchEvents } from "../api"
import TicketCard from "../components/TicketCard"

export default function SearchResults({ query }) {
  const [results, setResults] = useState([])

  useEffect(() => {
    if (!query) return
    searchEvents(query).then(setResults)
  }, [query])

  return (
    <div className="px-4 py-10">
      <h1 className="text-2xl font-bold">Resultados para: "{query}"</h1>

      {results.length === 0 && (
        <p className="text-gray-500 mt-4">Nenhum evento encontrado.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {results.map(event => (
          <TicketCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  )
}
