import React from "react";
import { motion } from "framer-motion";

const CARDS = [
  {
    icon: "media/images/pricingEquity.svg",
    title: "Free equity delivery",
    body: "All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.",
  },
  {
    icon: "media/images/intradayTrades.svg",
    title: "Intraday and F&O trades",
    body: "Flat ₹20 or 0.03% (whichever is lower) per executed order across equity, currency, and commodity trades.",
  },
  {
    icon: "media/images/pricingEquity.svg",
    title: "Free direct MF",
    body: "All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.",
  },
];

function Hero() {
  return (
    <>
      <div className="th-page-hero">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="eyebrow" style={{ justifyContent: "center" }}>Pricing</div>
          <h1>Free equity investing, flat ₹20 elsewhere</h1>
          <p className="lead">₹0 delivery and direct mutual funds. ₹20 flat on intraday and F&amp;O.</p>
        </motion.div>
      </div>

      <section className="th-section">
        <div className="wrap th-pricing-cards">
          {CARDS.map((c, i) => (
            <motion.div
              className="th-pricing-detail-card"
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <img src={c.icon} alt="" />
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Hero;
