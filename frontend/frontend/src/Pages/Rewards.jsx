import { useState, useEffect } from "react";
import "./Rewards.css";

export default function Rewards() {
  const [coins, setCoins] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedCoins = Number(localStorage.getItem("coins")) || 100;
    const savedHistory =
      JSON.parse(localStorage.getItem("rewardHistory")) || [];

    setCoins(savedCoins);
    setHistory(savedHistory);
  }, []);

  const useCoins = () => {
    if (coins < 20) {
      alert("❌ Not enough coins");
      return;
    }

    const newCoins = coins - 20;
    const newEntry = {
      text: "Used 20 coins for ₹20 discount",
      time: new Date().toLocaleString(),
    };

    setCoins(newCoins);
    setHistory([newEntry, ...history]);

    localStorage.setItem("coins", newCoins);
    localStorage.setItem(
      "rewardHistory",
      JSON.stringify([newEntry, ...history])
    );

    alert("💸 ₹20 discount applied!");
  };

  return (
    <div className="rewards-page">

      <h1>🎁 Rewards & Coins</h1>

      {/* COINS */}
      <div className="coins-card">
        <h2>🪙 {coins} Coins</h2>
        <p>Earn coins on every order</p>
      </div>

      {/* OFFERS */}
      <div className="offers-card">
        <h3>🔥 Available Offers</h3>

        <ul>
          <li>🎉 Get 10 coins for every order</li>
          <li>💸 Use 20 coins = ₹20 OFF</li>
          <li>🚚 Free delivery above 100 coins</li>
        </ul>

        <button className="redeem-btn" onClick={useCoins}>
          Use 20 Coins
        </button>
      </div>

      {/* HISTORY */}
      <div className="history-card">
        <h3>📜 Reward History</h3>

        {history.length === 0 ? (
          <p>No activity yet</p>
        ) : (
          history.map((h, i) => (
            <div key={i} className="history-item">
              <p>{h.text}</p>
              <span>{h.time}</span>
            </div>
          ))
        )}
      </div>

    </div>
  );
}