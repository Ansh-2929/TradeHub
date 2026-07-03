import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <motion.div
      className="th-product-row reverse"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h2>{productName}</h2>
        <p>{productDesription}</p>
        <div className="th-product-actions">
          <a href={learnMore || "#"} className="link-arrow">
            Learn more <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <div className="th-product-media">
        <img src={imageURL} alt={productName} />
      </div>
    </motion.div>
  );
}

export default RightSection;
