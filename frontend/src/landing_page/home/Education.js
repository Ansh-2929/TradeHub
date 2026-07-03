import React from "react";
import { motion } from "framer-motion";
import { BookOpen, MessageSquare, ArrowRight } from "lucide-react";

function Education() {
  return (
    <section className="th-section">
      <div className="wrap th-edu-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">Learn before you leap</div>
          <h2 style={{ fontSize: "2rem", marginBottom: 10 }}>
            Free, open market education
          </h2>
          <p>
            No paywalls on understanding what you're investing in. Everything
            from first principles to advanced options strategy.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="th-edu-card">
            <div className="th-feature-icon">
              <BookOpen size={20} />
            </div>
            <div>
              <h3>Varsity</h3>
              <p style={{ marginBottom: 10 }}>
                The largest free stock-market education library — basics to
                advanced trading, in plain language.
              </p>
              <a href="#" className="link-arrow">
                Start reading <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="th-edu-card">
            <div className="th-feature-icon">
              <MessageSquare size={20} />
            </div>
            <div>
              <h3>TradingQ&A</h3>
              <p style={{ marginBottom: 10 }}>
                India's most active investing community — ask, answer, and
                learn from real traders.
              </p>
              <a href="#" className="link-arrow">
                Join the community <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;
