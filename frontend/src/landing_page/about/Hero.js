import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <>
      <div className="th-page-hero">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow" style={{ justifyContent: "center" }}>About TradeHub</div>
          <h1>
            Simple, modern tools
            <br />
            for everyday investors
          </h1>
        </motion.div>
      </div>

      <section className="th-section">
        <motion.div
          className="wrap th-about-copy"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p>
              TradeHub started as a project to explore what a clean,
              no-nonsense investing experience could look like — free from
              clutter, hidden fees, and confusing jargon. The name reflects
              our goal: a single hub where trading and investing are easy to
              understand.
            </p>
            <p>Today, our in-house technology and straightforward pricing shape everything we build.</p>
            <p>Our platforms are designed to make placing orders, tracking holdings, and learning about markets as simple as possible.</p>
          </div>
          <div>
            <p>
              We also run open online educational and community initiatives
              to help retail traders and investors learn the basics.
            </p>
            <p>
              <Link to="/product" className="link-arrow" style={{ display: "inline-flex" }}>
                TradeHub Ventures
              </Link>
              , our fintech fund and incubator, backs early-stage ideas that
              aim to grow access to capital markets.
            </p>
            <p>We're always building something new — catch up on the latest on our blog.</p>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default Hero;
