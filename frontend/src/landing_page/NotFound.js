import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <div className="th-404">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="code">404</div>
        <h1 style={{ fontSize: "1.6rem", margin: "10px 0" }}>Page not found</h1>
        <p style={{ marginBottom: 24 }}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className="btn-th btn-th-primary">
          <ArrowLeft size={16} /> Back home
        </Link>
      </motion.div>
    </div>
  );
}

export default NotFound;
