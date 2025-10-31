import React from "react";
import { motion } from "framer-motion";

// Pexels image (hero) — visually evocative but loaded externally (no downloads)
const HERO = "https://images.pexels.com/photos/235621/pexels-photo-235621.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260";

export default function Header() {
  return (
    <header className="hero" role="banner" aria-label="Woodwalkers Quiz Header">
      <div className="hero-layer" />
      <img src={HERO} alt="" className="hero-image" aria-hidden="true" />
      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Woodwalkers — Interaktives Quiz
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          20 Fragen — ganze Reihe (Spoiler) · 5 Punkte pro Frage · Teste dein Wissen
        </motion.p>
      </div>
    </header>
  );
}
