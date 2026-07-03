import React from "react";
import { motion } from "framer-motion";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <div id="products">
        <div className="wrap">
          <LeftSection
            imageURL="media/images/pulse.png"
            productName="Pulse"
            productDesription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Pulse experience seamlessly on Android and iOS."
            tryDemo="#"
            learnMore="#"
            googlePlay="#"
            appStore="#"
          />
          <RightSection
            imageURL="media/images/ledger.png"
            productName="Ledger"
            productDesription="The central dashboard for your TradeHub account. Gain insights into your trades and investments with in-depth reports and visualisations."
            learnMore="#"
          />
          <LeftSection
            imageURL="media/images/sprout.png"
            productName="Sprout"
            productDesription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the experience on Android and iOS."
            tryDemo="#"
            learnMore="#"
            googlePlay="#"
            appStore="#"
          />
          <RightSection
            imageURL="media/images/pulseconnect.png"
            productName="Pulse Connect API"
            productDesription="Build powerful trading platforms and experiences with our simple HTTP/JSON APIs. If you're a startup, build your investment app and showcase it to our client base."
            learnMore="#"
          />
          <LeftSection
            imageURL="media/images/academy.png"
            productName="Academy mobile"
            productDesription="An easy-to-grasp collection of stock market lessons with in-depth coverage and illustrations, broken into bite-size cards you can learn on the go."
            tryDemo="#"
            learnMore="#"
            googlePlay="#"
            appStore="#"
          />
        </div>
      </div>
      <motion.p
        className="wrap"
        style={{ textAlign: "center", padding: "40px 24px" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        Want to know more about our technology stack? Check out the TradeHub.tech blog.
      </motion.p>
      <Universe />
    </>
  );
}

export default ProductsPage;
