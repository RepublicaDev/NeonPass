import React from "react";
import Header from "./Header";
import AnimatedBackground from "./AnimatedBackground";

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "var(--color-bg)" }}>
      <AnimatedBackground />
      <Header />
      <main className="app-main" style={{ padding: "28px 20px" }}>
        {children}
      </main>
    </div>
  );
}
