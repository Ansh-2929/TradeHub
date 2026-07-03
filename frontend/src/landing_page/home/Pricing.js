import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function Pricing() {
  return (
    <section className="th-section th-section-alt">
      <div className="wrap th-pricing-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">Pricing</div>
          <h2 style={{ fontSize: "2rem", marginBottom: 10 }}>
            Unbeatable, transparent pricing
          </h2>
          <p style={{ marginBottom: 20 }}>
            Flat fees, no hidden charges — pricing you can compute in your
            head before you place a trade.
          </p>
          <Link to="/pricing" className="link-arrow">
            See full pricing <ArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          className="th-price-cards"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="th-price-card">
            <div className="amount">₹0</div>
            <p>
              Free equity delivery and
              <br />
              direct mutual funds
            </p>
          </div>
          <div className="th-price-card">
            <div className="amount">₹20</div>
            <p>Intraday and F&amp;O, flat per order</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Pricing;
