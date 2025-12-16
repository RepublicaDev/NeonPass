import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/buscar?q=${encodeURIComponent(query)}`);
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      style={styles.form}
      animate={{ boxShadow: [
        "0 0 10px #ff4ecd",
        "0 0 20px #ff4ecd",
        "0 0 10px #ff4ecd"
      ]}}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <input
        placeholder="Buscar eventos, shows, festivais..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
      />

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        style={styles.button}
      >
        Buscar
      </motion.button>
    </motion.form>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: 10,
    background: "rgba(255,255,255,0.08)",
    padding: 10,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.25)",
    backdropFilter: "blur(10px)",
    maxWidth: 520,
    margin: "0 auto",
  },

  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    fontSize: 16,
  },

  button: {
    background: "linear-gradient(135deg,#ff4ecd,#7b5cff)",
    border: "none",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: 12,
    fontWeight: 700,
    cursor: "pointer",
  },
};
