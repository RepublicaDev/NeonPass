// src/components/TicketCard.jsx
import React from "react";
import { motion } from "framer-motion";

export default function TicketCard({
  title,
  date,
  location,
  type,
  price = "R$ 0,00",
  variant = "horizontal",
}) {
  const isHorizontal = variant === "horizontal";

  return (
    <motion.div
      className={`ticket ${isHorizontal ? "ticket-horizontal" : "ticket-vertical"}`}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <div className="ticket-content" style={{ flex: isHorizontal ? 1 : "auto" }}>
        <h3 className="event-title">{title}</h3>
        <p className="event-location">{location}</p>

        <div className="ticket-meta">
          <div>
            <span className="ticket-type">{type}</span>
            <strong className="ticket-date">{date}</strong>
          </div>

          <div className="ticket-price">
            <span className="price-badge">{price}</span>
            <small>Taxa: R$ 2,00</small>
          </div>
        </div>
      </div>

      <div className="holo-shimmer" />
    </motion.div>
  );
}
