import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Ticker from "../../components/Ticker";

const CHART_PATH =
  "M0,120 C30,110 45,60 75,65 C105,70 115,130 150,110 C185,90 190,20 230,25 C270,30 280,90 320,70 C355,53 365,10 400,15";

function Hero() {
  return (
    <>
      <Ticker />
      <section className="th-hero">
        <div className="th-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="eyebrow">Now open · flat-fee investing</div>
            <h1>
              Invest in <em>everything</em>,
              <br />
              understand every rupee.
            </h1>
            <p className="lead">
              Stocks, F&amp;O, mutual funds, and IPOs on one platform —
              transparent pricing, no hidden charges, built for people who
              want to actually understand what they own.
            </p>
            <div className="th-hero-actions">
              <Link to="/signup" className="btn-th btn-th-primary">
                Open free account <ArrowRight size={16} />
              </Link>
              <Link to="/product" className="link-arrow">
                See how it works <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="th-hero-chart-card"
          >
            <div className="th-hero-chart-head">
              <div>
                <div className="eyebrow" style={{ marginBottom: 4 }}>
                  TRDH · Portfolio value
                </div>
                <div className="th-hero-chart-price">₹4,82,140</div>
              </div>
              <span className="th-hero-chart-delta">▲ 3.8% today</span>
            </div>
            <svg viewBox="0 0 400 150" width="100%" height="150" fill="none">
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d={`${CHART_PATH} L400,150 L0,150 Z`}
                fill="url(#chartFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
              />
              <motion.path
                d={CHART_PATH}
                stroke="var(--signal)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }}
              />
              <motion.circle
                cx="400"
                cy="15"
                r="5"
                fill="var(--signal)"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 1.7 }}
              />
            </svg>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Hero;
