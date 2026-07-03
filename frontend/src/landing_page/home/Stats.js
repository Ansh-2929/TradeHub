import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, BellOff, Layers, TrendingUp, ArrowRight } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Trust with confidence",
    body: "1.3+ crore customers trust TradeHub with ₹3.5+ lakh crores worth of equity investments.",
  },
  {
    icon: BellOff,
    title: "No spam or gimmicks",
    body: "No gamification or push-notification tricks. High-quality apps you use at your own pace.",
  },
  {
    icon: Layers,
    title: "The TradeHub universe",
    body: "Not just an app, a whole ecosystem. 30+ integrations tailored to how you actually invest.",
  },
  {
    icon: TrendingUp,
    title: "Do better with money",
    body: "Nudge and Kill Switch don't just facilitate transactions — they help you invest with intent.",
  },
];

function Stats() {
  return (
    <section className="th-section">
      <div className="wrap th-feature-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">Why TradeHub</div>
          <h2 style={{ fontSize: "2rem", marginBottom: 8 }}>
            Trust, built into the product
          </h2>
          <p style={{ marginBottom: 30 }}>
            Not a promise on a landing page — decisions we've made in the
            product itself.
          </p>
          {FEATURES.map((f, i) => (
            <motion.div
              className="th-feature-item"
              key={f.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="th-feature-icon">
                <f.icon size={20} />
              </div>
              <div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="th-panel"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow" style={{ marginBottom: 18 }}>
            Ecosystem snapshot
          </div>
          {[
            { label: "Broking", value: "Equity · F&O · Currency" },
            { label: "Investing", value: "Direct mutual funds · IPOs" },
            { label: "Learning", value: "Free market education" },
            { label: "Community", value: "Live Q&A with 2M+ investors" },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "14px 0",
                borderTop: "1px solid var(--line)",
                fontSize: "0.92rem",
              }}
            >
              <span style={{ color: "var(--slate)" }}>{row.label}</span>
              <span className="mono" style={{ fontWeight: 500 }}>{row.value}</span>
            </div>
          ))}
          <div style={{ marginTop: 24, display: "flex", gap: 24, flexWrap: "wrap" }}>
            <Link to="/product" className="link-arrow">
              Explore products <ArrowRight size={16} />
            </Link>
            <Link to="/product" className="link-arrow">
              Try the demo <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Stats;
