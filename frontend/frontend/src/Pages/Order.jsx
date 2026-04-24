import { useState } from "react";
import "./Order.css";

export default function Order() {
  const [orderHistory, setOrderHistory] = useState([]);

  const meds = [
    {
      _id: "1",
      name: "Metformin",
      type: "Sugar Tablet",
      remaining: 1,
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "2",
      name: "Atenolol",
      type: "BP Tablet",
      remaining: 2,
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "6",
      name: "Dapagliflozin",
      type: "Sugar Tablet",
      remaining: 2,
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "7",
      name: "Lisinopril",
      type: "BP Tablet",
      remaining: 1,
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "8",
      name: "Cough Syrup",
      type: "Liquid",
      remaining: 2,
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "9",
      name: "Crocin Drops",
      type: "Children",
      remaining: 1,
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "10",
      name: "Dog Deworming",
      type: "Veterinary",
      remaining: 2,
      image: "https://cdn-icons-png.flaticon.com/512/616/616408.png"
    }
  ];

  const handleOrder = (med) => {
    const now = new Date();

    const newOrder = {
      ...med,
      time: now.toLocaleTimeString(),
      date: now.toLocaleDateString(),
    };

    setOrderHistory((prev) => [newOrder, ...prev]);
  };

  return (
    <div className="order-layout">

      {/* MAIN */}
      <div className="order-main">
        <h1>🛒 Order Medicines</h1>

        {meds.map((m) => (
          <div key={m._id} className="order-card">

            {/* 🔥 IMAGE ADDED */}
            <img src={m.image} alt={m.name} className="med-img" />

            <h3>{m.name}</h3>
            <p>{m.type}</p>
            <p>⚠️ {m.remaining} left</p>

            <button
              className="order-btn"
              onClick={() => handleOrder(m)}
            >
              Order Now
            </button>

          </div>
        ))}
      </div>

      {/* RIGHT SIDEBAR */}
      <div className="order-sidebar">
        <h3>🧾 Order History</h3>

        {orderHistory.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          orderHistory.map((o, i) => (
            <div key={i} className="history-item">
              <p>{o.name}</p>
              <p>{o.date}</p>
              <p>{o.time}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}