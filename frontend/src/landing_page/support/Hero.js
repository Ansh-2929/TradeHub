import React from "react";
import { motion } from "framer-motion";
import { LifeBuoy, Search } from "lucide-react";

function Hero() {
  return (
    <section className="th-support-hero">
      <div className="wrap" style={{ textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            <LifeBuoy size={14} /> Support portal
          </div>
          <h1 style={{ color: "var(--paper)", fontSize: "1.9rem", marginBottom: 22 }}>
            Search for an answer or browse a topic
          </h1>
          <div className="th-support-search">
            <Search size={18} color="var(--slate)" />
            <input placeholder="Eg. how do I activate F&O" />
          </div>
          <div className="th-support-quicklinks">
            <a href="#">Track account opening</a>
            <a href="#">Track segment activation</a>
            <a href="#">Intraday margins</a>
            <a href="#">Pulse user manual</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
