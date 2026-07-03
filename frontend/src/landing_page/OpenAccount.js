import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function OpenAccount() {
  return (
    <section className="th-section">
      <motion.div
        className="th-cta"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <div className="eyebrow" style={{ justifyContent: "center" }}>
          Takes under 5 minutes
        </div>
        <h2>Open a TradeHub account</h2>
        <p>
          Modern platforms and apps, ₹0 investments, and a flat ₹20 on
          intraday and F&amp;O trades.
        </p>
        <Link to="/signup" className="btn-th btn-th-primary">
          Sign up now <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
}

export default OpenAccount;
