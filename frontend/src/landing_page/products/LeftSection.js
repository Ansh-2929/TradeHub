import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <motion.div
      className="th-product-row"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="th-product-media">
        <img src={imageURL} alt={productName} />
      </div>
      <div>
        <h2>{productName}</h2>
        <p>{productDesription}</p>
        <div className="th-product-actions">
          <a href={tryDemo || "#"} className="btn-th btn-th-primary">
            Try demo <ArrowRight size={16} />
          </a>
          <a href={learnMore || "#"} className="link-arrow">
            Learn more <ArrowRight size={16} />
          </a>
        </div>
        <div className="th-badges">
          <a href={googlePlay || "#"}>
            <img src="media/images/googlePlayBadge.svg" alt="Get it on Google Play" />
          </a>
          <a href={appStore || "#"}>
            <img src="media/images/appstoreBadge.svg" alt="Download on the App Store" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default LeftSection;
