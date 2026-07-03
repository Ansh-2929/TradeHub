import React from "react";

// Coded logo: a candle + uptrend line, standing in for the TradeHub mark.
function LogoMark({ size = 30 }) {
  return (
    <svg
      className="th-logo-mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="32" height="32" rx="8" fill="var(--ink)" />
      <path
        d="M6 21L12.5 14.5L17 18L26 8"
        stroke="var(--signal)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20 8H26V14" stroke="var(--signal)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default LogoMark;
