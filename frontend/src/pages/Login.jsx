import React from "react";
import Button from "../components/Button";

export default function Login() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Entrar</h1>

      <div style={styles.card}>
        <input placeholder="Email" style={styles.input} />
        <input placeholder="Senha" type="password" style={styles.input} />

        <Button>Login</Button>

        <p style={styles.registerText}>
          Não tem conta? <span style={styles.link}>Criar agora</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "80px auto",
    textAlign: "center",
  },

  title: {
    fontSize: "42px",
    fontWeight: 800,
    marginBottom: "30px",
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    padding: "30px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "none",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
  },

  registerText: {
    marginTop: "20px",
    opacity: 0.8,
  },

  link: {
    color: "var(--color-accent)",
    cursor: "pointer",
  },
};
