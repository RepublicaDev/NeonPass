import React from "react";
import { motion } from "framer-motion";

/**
 * Props:
 *  - title, date, location, type, price
 *  - variant: "horizontal" | "vertical"
 */
export default function TicketCard({ title, date, location, type, price = "R$ 0,00", variant = "horizontal" }) {
  const isHorizontal = variant === "horizontal";

  return (
    <motion.div
      className={`ticket ${isHorizontal ? "ticket-horizontal" : "ticket-vertical"}`}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="ticket-content" style={{ flex: isHorizontal ? "1 1 auto" : "auto" }}>
        <h3 className="event-title" style={{ color: "#051022", fontWeight: 900 }}>{title}</h3>
        <p style={{ margin: "6px 0 10px", color: "#333" }}>{location}</p>

        <div className="ticket-meta" style={{ marginTop: 8 }}>
          <div>
            <div style={{ fontSize: 13, color: "#444" }}>{type}</div>
            <div style={{ fontSize: 14, color: "#222", fontWeight: 800 }}>{date}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div className="price-badge">{price}</div>
            <div style={{ fontSize: 12, marginTop: 6, color: "#666" }}>Taxa: R$ 2,00</div>
          </div>
        </div>
      </div>

      {/* holographic overlay */}
      <div className="holo-shimmer" />

    </motion.div>
  );
}
