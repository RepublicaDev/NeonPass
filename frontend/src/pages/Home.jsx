import NeonButton from "../components/NeonButton";
import TicketCard from "../components/TicketCard";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.title}>NeonPass Music Festival</h1>
        <p style={styles.subtitle}>
          5–6 Junho 2030 • Warner & Spencer Stadium
        </p>

        <NeonButton>Ver Ingressos</NeonButton>
      </section>

      {/* TICKETS */}
      <section style={styles.tickets}>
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
    </>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "90px 20px 40px",
  },

  title: {
    fontSize: 48,
    fontWeight: 900,
    color: "white",
    marginBottom: 8,
  },

  subtitle: {
    color: "#cfc9d8",
    marginBottom: 22,
  },

  tickets: {
    maxWidth: 1100,
    margin: "40px auto",
    display: "grid",
    gap: 24,
  },
};
