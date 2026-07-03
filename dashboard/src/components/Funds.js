import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const formatMoney = (n) =>
  n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [mode, setMode] = useState(null); // "add" | "withdraw" | null
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadFunds = () => {
    api.get("/funds").then((res) => setFunds(res.data));
  };

  useEffect(() => {
    loadFunds();
  }, []);

  const openForm = (which) => {
    setMode(which);
    setAmount("");
    setError("");
  };

  const closeForm = () => {
    setMode(null);
    setAmount("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const value = Number(amount);
    if (!value || value <= 0) {
      setError("Enter an amount greater than 0");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = mode === "add" ? "/funds/add" : "/funds/withdraw";
      const res = await api.post(endpoint, { amount: value });
      setFunds(res.data);
      closeForm();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <button className="btn btn-green" onClick={() => openForm("add")}>
          Add funds
        </button>
        <button className="btn btn-blue" onClick={() => openForm("withdraw")}>
          Withdraw
        </button>
      </div>

      {mode && (
        <form className="funds-form" onSubmit={handleSubmit} style={{ margin: "16px 0", maxWidth: 320 }}>
          <label style={{ display: "block", marginBottom: 6, fontSize: "0.9rem" }}>
            {mode === "add" ? "Amount to add (₹)" : "Amount to withdraw (₹)"}
          </label>
          <input
            type="number"
            min="1"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            autoFocus
            style={{ padding: "8px 10px", width: "100%", marginBottom: 8 }}
          />
          {error && <p style={{ color: "#e5484d", fontSize: "0.85rem", marginBottom: 8 }}>{error}</p>}
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-blue" disabled={submitting}>
              {submitting ? "Please wait…" : "Confirm"}
            </button>
            <button type="button" className="btn" onClick={closeForm} disabled={submitting}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{funds ? formatMoney(funds.availableMargin) : "—"}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{funds ? formatMoney(funds.usedMargin) : "—"}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{funds ? formatMoney(funds.availableMargin) : "—"}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening balance</p>
              <p>{funds ? formatMoney(funds.balance) : "—"}</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
