import React from "react";
import { motion } from "framer-motion";

function Team() {
  return (
    <section className="th-section th-section-alt">
      <motion.div
        className="wrap th-team-grid"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <div className="th-team-photo">
            <img src="media/images/founder.jpg" alt="TradeHub founding team" />
          </div>
        </div>
        <div>
          <div className="eyebrow">People</div>
          <h2 style={{ fontSize: "1.8rem", marginBottom: 16 }}>Our founding team</h2>
          <p style={{ marginBottom: 14 }}>
            TradeHub was started by a small team of engineers and traders who
            wanted a simpler, more transparent way to invest. This project
            brings that vision together as a learning exercise in building a
            modern trading platform from the ground up.
          </p>
          <p style={{ marginBottom: 14 }}>
            We care about clear pricing, dependable technology, and giving
            people the tools to understand their own trades.
          </p>
          <p style={{ fontSize: "0.9rem" }}>
            Connect on <a href="#" className="link-arrow" style={{ display: "inline" }}>Homepage</a> ·{" "}
            <a href="#" className="link-arrow" style={{ display: "inline" }}>Community</a> ·{" "}
            <a href="#" className="link-arrow" style={{ display: "inline" }}>Twitter</a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default Team;
