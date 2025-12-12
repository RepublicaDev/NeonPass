import React from "react";

export default function Button({ children, onClick }) {
  return (
    <button onClick={onClick} style={styles.btn}>
      {children}
    </button>
  );
}

const styles = {
  btn: {
    padding: "12px 26px",
    background: "var(--color-accent)",
    border: "none",
    color: "#fff",
    fontWeight: 600,
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    boxShadow: "0 0 15px var(--color-accent)",
    transition: "0.2s",
  }
};
