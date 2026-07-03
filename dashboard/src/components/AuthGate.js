import React, { useEffect, useState } from "react";

const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

const AuthGate = ({ children }) => {
  const [checked, setChecked] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incomingToken = params.get("token");

    if (incomingToken) {
      localStorage.setItem("tradehub_token", incomingToken);
      // Strip the token out of the URL bar so it isn't left visible/bookmarked.
      window.history.replaceState({}, document.title, window.location.pathname);
      setHasToken(true);
    } else {
      setHasToken(!!localStorage.getItem("tradehub_token"));
    }
    setChecked(true);
  }, []);

  if (!checked) return null;

  if (!hasToken) {
    return (
      <div style={{ maxWidth: "480px", margin: "80px auto", textAlign: "center", padding: "0 20px" }}>
        <h2 style={{ marginBottom: "12px" }}>You're not logged in</h2>
        <p style={{ color: "#666", marginBottom: "24px" }}>
          Log in or create a TradeHub account to view your dashboard.
        </p>
        <a
          href={`${FRONTEND_URL}/login`}
          style={{
            display: "inline-block",
            padding: "10px 20px",
            marginRight: "12px",
            backgroundColor: "#387ED1",
            color: "#fff",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          Log in
        </a>
        <a
          href={`${FRONTEND_URL}/signup`}
          style={{
            display: "inline-block",
            padding: "10px 20px",
            border: "1px solid #387ED1",
            color: "#387ED1",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          Sign up
        </a>
      </div>
    );
  }

  return children;
};

export default AuthGate;
