import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.logo}>Ticket<span style={styles.glow}>Dourado</span></h1>

      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/tickets" style={styles.link}>Ingressos</Link>
        <Link to="/login" style={styles.link}>Login</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    zIndex: 2,
  },

  logo: {
    fontSize: "32px",
    fontWeight: 900,
    letterSpacing: "-1px",
  },

  glow: {
    color: "var(--color-accent)",
  },

  nav: {
    display: "flex",
    gap: "20px",
  },

  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "18px",
    transition: "0.2s",
  }
};
