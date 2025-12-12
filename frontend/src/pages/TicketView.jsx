import React from "react";
import Layout from "../components/Layout";



import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getEvent, createTicket } from "../api";

export default function TicketView() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getEvent(id).then((data) => setEvent(data));
  }, [id]);

  const handleBuy = async () => {
    const ticket = {
      event: event._id,
      quantity,
      price: event.price * quantity,
    };

    const response = await createTicket(ticket);
    setMessage(`Compra realizada! Ticket ID: ${response._id}`);
  };

  if (!event) return <p>Carregando...</p>;

  return (
    <div className="p-4">
      <img
        src={event.image || "https://via.placeholder.com/600"}
        alt={event.title}
        className="w-full rounded-lg h-64 object-cover"
      />

      <h1 className="text-3xl font-bold mt-4">{event.title}</h1>
      <p className="text-gray-600">{event.location}</p>
      <p className="text-blue-700 font-semibold text-xl">
        R$ {event.price.toFixed(2)}
      </p>

      <p className="mt-2">
        <strong>Ingressos disponíveis:</strong> {event.available}
      </p>

      <input
        type="number"
        min="1"
        max={event.available}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border rounded px-2 py-1 w-20 mt-2"
      />

      <button
        onClick={handleBuy}
        className="block mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Comprar
      </button>

      {message && <p className="mt-4 text-green-700">{message}</p>}
    </div>
  );
}