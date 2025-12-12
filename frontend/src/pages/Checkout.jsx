import React from "react";
import Button from "../components/Button";

export default function Checkout() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Finalizar Compra</h1>

      <div style={styles.box}>
        <h2>Resumo do Ingresso</h2>

        <div style={styles.summary}>
          <p><strong>Evento:</strong> SHOWDWE MUSIC FESTIVAL</p>
          <p><strong>Tipo:</strong> 1-Day Pass – Regular</p>
          <p><strong>Data:</strong> 06.06.2030</p>
          <p><strong>Preço:</strong> R$ 399,00</p>
        </div>

        <h3 style={styles.subtitle}>Informações do Comprador</h3>

        <form style={styles.form}>
          <input placeholder="Nome Completo" style={styles.input} />
          <input placeholder="Email" style={styles.input} />
          <input placeholder="CPF" style={styles.input} />
        </form>

        <Button>Confirmar Compra</Button>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "700px", margin: "0 auto" },

  title: {
    fontSize: "40px",
    fontWeight: 800,
    marginBottom: "25px",
  },

  box: {
    background: "rgba(255,255,255,0.05)",
    padding: "30px",
    borderRadius: "14px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  summary: { marginBottom: "25px", lineHeight: "28px" },

  subtitle: {
    marginTop: "20px",
    marginBottom: "10px",
    fontWeight: 700,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "20px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
  },
};
