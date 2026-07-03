import React from "react";
import { motion } from "framer-motion";

const CATEGORIES = [
  ["Futures and Options", "Commodity derivatives", "Currency derivatives"],
  ["Stocks & IPOs", "Direct mutual funds", "Bonds & govt. securities"],
];

function Awards() {
  return (
    <section className="th-section th-section-alt">
      <div className="wrap th-stat-hero">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="eyebrow">Scale</div>
          <div className="th-stat-number">
            15<span>%</span>
          </div>
          <p style={{ marginTop: 8 }}>of all daily retail order volume in India</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>
            One of India's largest stock brokers
          </h2>
          <p>
            2+ million TradeHub clients trade and invest across nearly every
            instrument in the Indian market:
          </p>
          <div className="th-feature-grid" style={{ gap: 0, marginTop: 10 }}>
            {CATEGORIES.map((col, i) => (
              <ul className="th-stat-list" key={i}>
                {col.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Awards;
