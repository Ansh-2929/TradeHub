import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import api from "../../api";

const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/signup", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      // Hand the token to the dashboard app (separate origin) via URL param.
      window.location.href = `${DASHBOARD_URL}/?token=${encodeURIComponent(res.data.token)}`;
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="th-auth-wrap">
      <motion.div
        className="th-auth-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1>Create your TradeHub account</h1>

        {error && <div className="th-auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="th-field">
            <label>Full name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="th-field">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="th-field">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} minLength={6} required />
          </div>
          <div className="th-field">
            <label>Confirm password</label>
            <input type="password" name="confirm" value={form.confirm} onChange={handleChange} minLength={6} required />
          </div>
          <button type="submit" className="btn-th btn-th-primary th-auth-submit" disabled={loading}>
            {loading ? "Creating account…" : <>Sign up <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="th-auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Signup;
