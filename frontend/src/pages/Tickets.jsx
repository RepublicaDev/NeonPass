import React from "react";
import TicketCard from "../components/TicketCard";

export default function Tickets() {
  return (
    <div>
      <h1 style={styles.title}>Ingressos Disponíveis</h1>

      <div style={styles.list}>
        <TicketCard
          title="1-Day Pass"
          type="EARLY ENTRY"
          date="05.06.2030"
        />

        <TicketCard
          title="1-Day Pass"
          type="REGULAR"
          date="06.06.2030"
        />

        <TicketCard
          title="VIP Experience"
          type="PREMIUM"
          date="05–06.2030"
        />
      </div>
    </div>
  );
}

const styles = {
  title: {
    fontSize: "40px",
    fontWeight: 800,
    marginBottom: "30px",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  }
};
