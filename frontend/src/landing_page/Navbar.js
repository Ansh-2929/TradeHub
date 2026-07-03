import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LogoMark from "../components/LogoMark";

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/product", label: "Product" },
  { to: "/pricing", label: "Pricing" },
  { to: "/support", label: "Support" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="th-nav">
      <div className="th-nav-inner">
        <Link className="th-logo" to="/" onClick={() => setOpen(false)}>
          <LogoMark />
          TradeHub
        </Link>

        <ul className="th-nav-links">
          {LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <div className="th-nav-cta">
          <Link to="/login" className="btn-th btn-th-ghost">
            Login
          </Link>
          <Link to="/signup" className="btn-th btn-th-primary">
            Sign up
          </Link>
          <button
            className="th-nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`th-nav-mobile ${open ? "open" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link to="/login" onClick={() => setOpen(false)}>
          Login
        </Link>
        <Link to="/signup" onClick={() => setOpen(false)}>
          Sign up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
