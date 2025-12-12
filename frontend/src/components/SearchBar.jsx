import React from "react";

export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Buscar eventos..."
      onChange={(e) => onSearch(e.target.value)}
      className="w-full px-4 py-2 rounded bg-darkLight border border-gold text-gold placeholder-goldLight focus:ring-2 focus:ring-gold"
    />
  );
}
