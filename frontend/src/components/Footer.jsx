import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} NeonPass — All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: { padding: "18px 12px", textAlign: "center", color: "#cfc9d8", zIndex: 3 }
};
