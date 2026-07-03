import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PARTNERS = [
  "Cascade — algo trading",
  "Optix — options tools",
  "Basket Club — curated baskets",
  "Coverly — insurance advice",
  "TradeHub Fund House — mutual funds",
  "Ledger Bonds — fixed income",
];

function Universe() {
  return (
    <section className="th-section th-section-alt">
      <div className="wrap" style={{ textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow" style={{ justifyContent: "center" }}>Ecosystem</div>
          <h2 style={{ fontSize: "1.9rem", marginBottom: 10 }}>The TradeHub Universe</h2>
          <p style={{ maxWidth: 520, margin: "0 auto" }}>
            Extend your trading and investment experience further with our
            partner platforms.
          </p>
        </motion.div>

        <div className="th-universe-grid">
          {PARTNERS.map((p, i) => (
            <motion.div
              className="th-universe-card"
              key={p}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <img src="media/images/partnerLogo.png" alt="" />
              <p className="mono" style={{ fontSize: "0.85rem" }}>{p}</p>
            </motion.div>
          ))}
        </div>

        <Link to="/signup" className="btn-th btn-th-primary" style={{ marginTop: 44 }}>
          Sign up now <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default Universe;
