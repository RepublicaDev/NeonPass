import React from "react";
import { motion } from "framer-motion";

export default function NeonButton({ children, onClick, className }) {
  return (
    <motion.button
      onClick={onClick}
      className={`neon-btn ${className || ""}`}
      initial={{ scale: 1 }}
      animate={{ boxShadow: ["0 6px 28px rgba(255,62,165,0.18)", "0 12px 60px rgba(184,76,255,0.20)", "0 6px 28px rgba(255,62,165,0.18)"] }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
    >
      {children}
    </motion.button>
  );
}
