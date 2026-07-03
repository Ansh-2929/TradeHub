import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <div className="th-page-hero">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="eyebrow" style={{ justifyContent: "center" }}>Technology</div>
        <h1>Sleek, modern, intuitive trading platforms</h1>
        <p className="lead">
          Five products, one account. Built to feel fast and get out of your way.
        </p>
        <div style={{ marginTop: 22 }}>
          <a href="#products" className="link-arrow" style={{ display: "inline-flex", justifyContent: "center" }}>
            See investment offerings <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default Hero;
