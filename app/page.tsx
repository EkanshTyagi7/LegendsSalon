"use client";

import CanvasSequence from "./components/CanvasSequence";
import Navbar from "./components/Navbar";
import { motion } from "framer-motion";

export default function Home() {
  const fadeUpVariant: any = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <main style={{ position: "relative" }}>
      <CanvasSequence />
      <Navbar />

      <div style={{ position: "relative", zIndex: 10, height: "500vh", width: "100%" }}>
        {/* HERO INTRO (0-20%) */}
        <section className="section-container mobile-center" style={{ alignItems: "center", textAlign: "center" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5, margin: "-100px" }}
            variants={fadeUpVariant}
          >
            <h1 className="title-text hero-title cinematic-text">Luxury in Every Detail</h1>
            <p className="sub-text" style={{ margin: "0 auto 1.5rem" }}>Where beauty, craftsmanship, and experience come together.</p>
            <p className="support-text" style={{ margin: "0 auto" }}>Premium salon experiences designed around confidence, elegance, and self-expression.</p>
          </motion.div>
        </section>

        {/* THE EXPERIENCE (20-40%) */}
        <section className="section-container mobile-center" style={{ alignItems: "flex-start", textAlign: "left" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={fadeUpVariant}
          >
            <h2 className="title-text cinematic-text">Crafted Around You</h2>
            <p className="sub-text">Every appointment is designed with precision, care, and artistry.</p>
            <p className="support-text">From styling to color, every detail is tailored to your individuality.</p>
          </motion.div>
        </section>

        {/* BEAUTY TRANSFORMATION (40-60%) */}
        <section className="section-container mobile-center" style={{ alignItems: "flex-end", textAlign: "right" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={fadeUpVariant}
          >
            <h2 className="title-text cinematic-text">Beauty in Motion</h2>
            <p className="sub-text" style={{ marginLeft: "auto" }}>Luxury styling meets modern techniques in an atmosphere designed for transformation.</p>
            <p className="support-text" style={{ marginLeft: "auto" }}>An immersive salon experience focused on comfort, confidence, and timeless beauty.</p>
          </motion.div>
        </section>

        {/* ATMOSPHERE & ELEGANCE (60-80%) */}
        <section className="section-container mobile-center" style={{ alignItems: "center", textAlign: "center" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={fadeUpVariant}
          >
            <h2 className="title-text cinematic-text">More Than a Salon</h2>
            <p className="sub-text" style={{ margin: "0 auto" }}>A refined beauty experience inspired by elegance, creativity, and modern luxury.</p>
          </motion.div>
        </section>

        {/* FINAL CTA (80-100%) */}
        <section className="section-container mobile-center" style={{ alignItems: "center", textAlign: "center" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={fadeUpVariant}
            className="cta-box"
          >
            <h2 className="title-text cta-title cinematic-text">Step Into Your Signature Look</h2>
            <p className="sub-text" style={{ margin: "0 auto 3rem" }}>Luxury salon experiences designed to make every visit unforgettable.</p>
            
            <div className="cta-buttons">
              <button style={{
                backgroundColor: "var(--color-accent-gold)",
                color: "#000",
                border: "none",
                padding: "1rem 2.5rem",
                fontFamily: "var(--font-inter)",
                fontSize: "0.9rem",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(200, 169, 126, 0.5)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                Book Your Appointment
              </button>
              
              <button style={{
                backgroundColor: "transparent",
                color: "var(--color-text-primary)",
                border: "1px solid rgba(244, 239, 232, 0.3)",
                padding: "1rem 2.5rem",
                fontFamily: "var(--font-inter)",
                fontSize: "0.9rem",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-text-primary)';
                e.currentTarget.style.backgroundColor = 'rgba(244, 239, 232, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(244, 239, 232, 0.3)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              >
                Explore Services
              </button>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
