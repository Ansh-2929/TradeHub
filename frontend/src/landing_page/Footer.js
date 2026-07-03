import React from "react";
import { Link } from "react-router-dom";
import LogoMark from "../components/LogoMark";

function Footer() {
  return (
    <footer className="th-footer">
      <div className="th-footer-inner">
        <div>
          <Link to="/" className="th-logo" style={{ marginBottom: 14, display: "inline-flex" }}>
            <LogoMark />
            TradeHub
          </Link>
          <p style={{ fontSize: "0.85rem", marginTop: 12, maxWidth: 220 }}>
            &copy; 2020–2026 TradeHub Technologies. A student project — not a
            registered broker.
          </p>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/product">Products</Link>
          <Link to="/pricing">Pricing</Link>
          <a href="#">Careers</a>
        </div>
        <div>
          <h4>Support</h4>
          <Link to="/support">Contact</Link>
          <Link to="/support">Support portal</Link>
          <a href="#">List of charges</a>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/signup">Open an account</Link>
          <Link to="/login">Login</Link>
          <a href="#">Fund transfer</a>
        </div>
      </div>
      <div className="th-footer-legal">
        This is a portfolio project built for demonstration purposes. It is
        not a real brokerage, does not hold client funds, and no data shown
        represents real trades.
      </div>
    </footer>
  );
}

export default Footer;
