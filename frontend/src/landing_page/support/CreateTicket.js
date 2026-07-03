import React from "react";
import { motion } from "framer-motion";
import { UserPlus, Wallet, LineChart, ShieldCheck, FileText, HelpCircle } from "lucide-react";

const TOPICS = [
  {
    icon: UserPlus,
    title: "Account opening",
    links: ["Online account opening", "Offline account opening", "Company / Partnership / HUF account", "NRI account opening"],
  },
  {
    icon: Wallet,
    title: "Funds",
    links: ["Adding funds", "Withdrawing funds", "Fund transfer failures", "Linked bank accounts"],
  },
  {
    icon: LineChart,
    title: "Trading & orders",
    links: ["Placing an order", "Order rejections", "Margin requirements", "Intraday leverage (MIS & CO)"],
  },
  {
    icon: ShieldCheck,
    title: "Segment activation",
    links: ["F&O activation", "Commodity activation", "Currency activation", "Document requirements"],
  },
  {
    icon: FileText,
    title: "Charges & reports",
    links: ["Brokerage charges", "Contract notes", "Tax P&L statements", "Account statements"],
  },
  {
    icon: HelpCircle,
    title: "Getting started",
    links: ["TradeHub 3-in-1 account", "Setting up Pulse", "KYC and verification", "General FAQs"],
  },
];

function CreateTicket() {
  return (
    <section className="th-section">
      <div className="wrap">
        <motion.h2
          style={{ fontSize: "1.6rem", marginBottom: 36 }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          To create a ticket, select a relevant topic
        </motion.h2>
        <div className="th-ticket-grid">
          {TOPICS.map((t, i) => (
            <motion.div
              className="th-ticket-card"
              key={t.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <h4>
                <t.icon size={18} color="var(--signal)" /> {t.title}
              </h4>
              {t.links.map((l) => (
                <a href="#" key={l}>{l}</a>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CreateTicket;
