import NeonButton from "../components/NeonButton";
import TicketCard from "../components/TicketCard";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.title}>NeonPass Festival — Emy & República</h1>
        <p style={styles.subtitle}>
          5 e 6 de Junho de 2026 • Arena República
        </p>

        <NeonButton>Ver Ingressos</NeonButton>
      </section>

      {/* TICKETS */}
      <section style={styles.tickets}>
        <TicketCard
          title="Noite Disco"
          type="Entrada Antecipada"
          date="05.06.2030"
          location="Arena República"
          price="R$ 30,00"
          variant="horizontal"
        />

        <TicketCard
          title="Festival da República"
          type="Entrada Regular"
          date="06.06.2030"
          location="Arena República"
          price="R$ 20,00"
          variant="horizontal"
        />

        <TicketCard
          title="Show do Kaya'na'Gandaia"
          type="Entrada Regular"
          date="06.06.2030"
          location="Arena República"
          price="R$ 20,00"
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
