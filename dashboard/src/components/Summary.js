import React, { useState, useEffect } from "react";
import api from "../api";

const Summary = () => {
  const [holdings, setHoldings] = useState([]);
  const [funds, setFunds] = useState(null);
  const [userName, setUserName] = useState("User");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get("/allHoldings"),
      api.get("/funds"),
      api.get("/me").catch(() => null), // optional: don't block summary if this fails
    ]).then(([holdingsRes, fundsRes, meRes]) => {
      setHoldings(holdingsRes.data);
      setFunds(fundsRes.data);
      if (meRes?.data?.name) setUserName(meRes.data.name);
      setLoaded(true);
    });
  }, []);

  const totalInvestment = holdings.reduce((sum, s) => sum + s.avg * s.qty, 0);
  const totalCurrentValue = holdings.reduce((sum, s) => sum + s.price * s.qty, 0);
  const holdingsPnL = totalCurrentValue - totalInvestment;
  const holdingsPnLPercent =
    totalInvestment > 0 ? (holdingsPnL / totalInvestment) * 100 : 0;

  const formatShort = (n) => {
    const sign = n < 0 ? "-" : "";
    const abs = Math.abs(n);
    if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(2)}k`;
    return `${sign}${abs.toFixed(2)}`;
  };

  return (
    <>
      <div className="username">
        <h6>Hi, {userName}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{loaded ? formatShort(funds.availableMargin) : "—"}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{loaded ? formatShort(funds.usedMargin) : "—"}</span>{" "}
            </p>
            <p>
              Opening balance <span>{loaded ? formatShort(funds.balance) : "—"}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={holdingsPnL >= 0 ? "profit" : "loss"}>
              {loaded ? formatShort(holdingsPnL) : "—"}{" "}
              <small>
                {loaded ? `${holdingsPnLPercent >= 0 ? "+" : ""}${holdingsPnLPercent.toFixed(2)}%` : ""}
              </small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{loaded ? formatShort(totalCurrentValue) : "—"}</span>{" "}
            </p>
            <p>
              Investment <span>{loaded ? formatShort(totalInvestment) : "—"}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
