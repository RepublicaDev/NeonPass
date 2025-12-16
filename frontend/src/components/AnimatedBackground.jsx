import React from "react";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden>
      {/* Neon blobs */}
      <motion.div
        className="neon-blob"
        style={{ left: "-180px", top: "-120px", background: "radial-gradient(circle, var(--neon-pink), transparent 40%)" }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0], opacity: [0.8, 0.6, 0.8] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="neon-blob"
        style={{ right: "-200px", bottom: "-140px", background: "radial-gradient(circle, var(--neon-purple), transparent 40%)" }}
        animate={{ x: [0, -40, 0], y: [0, 30, 0], opacity: [0.8, 0.55, 0.8] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />

      {/* SVG waves — subtle movement left-right */}
      <motion.svg className="waves" viewBox="0 0 1200 200" preserveAspectRatio="none"
        animate={{ x: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      >
        <path d="M0,120 C150,200 350,0 600,120 C850,240 1050,60 1200,120 L1200,200 L0,200 Z"
          fill="#ffffff" opacity="0.06" />
      </motion.svg>
    </div>
  );
  
}

