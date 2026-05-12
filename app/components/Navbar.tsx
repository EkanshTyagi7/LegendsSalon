"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="nav-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.5s ease',
        backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.7)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(200, 169, 126, 0.1)' : '1px solid transparent'
      }}
    >
      <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.5rem', fontWeight: 400, color: 'var(--color-text-primary)' }}>
        Legends Salon
      </div>

      <div className="nav-links">
        <a href="#overview" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-gold)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}>Overview</a>
        <a href="#services" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-gold)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}>Services</a>
        <a href="#experience" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-gold)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}>Experience</a>
        <a href="#gallery" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-gold)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}>Gallery</a>
      </div>

      <button style={{
        backgroundColor: 'transparent',
        color: 'var(--color-accent-gold)',
        border: '1px solid var(--color-accent-gold)',
        padding: '0.75rem 1.5rem',
        fontFamily: 'var(--font-inter)',
        fontSize: '0.85rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        borderRadius: '2px'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--color-accent-gold)';
        e.currentTarget.style.color = '#000';
        e.currentTarget.style.boxShadow = '0 0 15px rgba(200, 169, 126, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
        e.currentTarget.style.color = 'var(--color-accent-gold)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      >
        Book Appointment
      </button>
    </motion.nav>
  );
}
