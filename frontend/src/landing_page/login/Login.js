import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import api from "../../api";

const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/login", form);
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
        <h1>Log in to TradeHub</h1>

        {error && <div className="th-auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="th-field">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="th-field">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-th btn-th-primary th-auth-submit" disabled={loading}>
            {loading ? "Logging in…" : <>Log in <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="th-auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;
