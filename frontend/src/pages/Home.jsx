import React from "react";
import NeonButton from "../components/NeonButton";
import TicketCard from "../components/TicketCard";

export default function Home() {
  return (
    <div>
      <section style={{ textAlign: "center", padding: "90px 20px 40px" }}>
        <h1 style={{ fontSize: 48, fontWeight: 900, color: "white", marginBottom: 8 }}>
          SHOWDWE MUSIC FESTIVAL
        </h1>
        <p style={{ color: "#cfc9d8", marginBottom: 22 }}>5–6 Junho 2030 • Warner & Spencer Stadium</p>
        <NeonButton>Ver Ingressos</NeonButton>
      </section>

      <section style={{ maxWidth: 1100, margin: "40px auto" }}>
        <TicketCard
          title="1-Day Pass"
          type="Early Entry"
          date="05.06.2030"
          location="Warner & Spencer"
          price="R$ 199,00"
          variant="horizontal"
        />

        <TicketCard
          title="1-Day Pass"
          type="Regular"
          date="06.06.2030"
          location="Warner & Spencer"
          price="R$ 149,00"
          variant="horizontal"
        />
      </section>
    </div>
  );
}
