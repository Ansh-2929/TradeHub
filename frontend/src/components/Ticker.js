import React from "react";

const SYMBOLS = [
  { sym: "NIFTY 50", price: "24,812.35", delta: "+0.64%", up: true },
  { sym: "SENSEX", price: "81,406.90", delta: "+0.58%", up: true },
  { sym: "RELIANCE", price: "2,945.10", delta: "-0.21%", up: false },
  { sym: "TCS", price: "3,881.55", delta: "+1.12%", up: true },
  { sym: "HDFCBANK", price: "1,672.40", delta: "+0.33%", up: true },
  { sym: "INFY", price: "1,528.80", delta: "-0.47%", up: false },
  { sym: "ITC", price: "462.15", delta: "+0.19%", up: true },
];

function TickerRow() {
  return (
    <>
      {SYMBOLS.map((s) => (
        <span className={`th-ticker-item ${s.up ? "up" : "down"}`} key={s.sym}>
          <span className="sym">{s.sym}</span>
          {s.price}
          <span>{s.up ? "▲" : "▼"} {s.delta}</span>
        </span>
      ))}
    </>
  );
}

function Ticker() {
  return (
    <div className="th-ticker" aria-hidden="true">
      <div className="th-ticker-track">
        <TickerRow />
        <TickerRow />
      </div>
    </div>
  );
}

export default Ticker;
