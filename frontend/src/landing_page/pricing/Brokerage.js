import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function Brokerage() {
  return (
    <section className="th-section th-section-alt">
      <motion.div
        className="wrap th-brokerage-grid"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <a href="#" className="link-arrow" style={{ marginBottom: 16, display: "inline-flex" }}>
            Brokerage calculator <ArrowRight size={16} />
          </a>
          <ul>
            <li>Call & Trade and RMS auto-squareoff: additional ₹50 + GST per order.</li>
            <li>Digital contract notes are sent via e-mail.</li>
            <li>Physical contract notes, if required, are charged ₹20 each. Courier charges apply.</li>
            <li>NRI account (non-PIS): 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
            <li>NRI account (PIS): 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
            <li>Accounts in debit balance are charged ₹40 per executed order instead of ₹20.</li>
          </ul>
        </div>
        <div>
          <a href="#" className="link-arrow" style={{ display: "inline-flex" }}>
            List of charges <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Brokerage;
