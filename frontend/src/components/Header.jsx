import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.left}>
        <Link to="/" style={styles.brand}>
          <span style={styles.logoText}>Neon</span><span style={styles.logoAccent}>Pass</span>
        </Link>
      </div>

      <div style={styles.center}>
        <SearchBar />
      </div>

      <nav style={styles.nav}>
        <Link to="/tickets" style={styles.link}>Ingressos</Link>
        <Link to="/register" style={styles.link}>Cadastro</Link>
        <Link to="/login" style={styles.link}>Login</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", zIndex: 3 },
  left: { display: "flex", alignItems: "center" },
  brand: { textDecoration: "none" },
  logoText: { fontSize: 22, fontWeight: 800, color: "#fff" },
  logoAccent: { fontSize: 22, fontWeight: 900, color: "var(--neon-pink)", marginLeft: 6 },
  center: { flex: 1, display: "flex", justifyContent: "center" },
  nav: { display: "flex", gap: 18 },
  link: { color: "#fff", textDecoration: "none", fontWeight: 600 }
};
