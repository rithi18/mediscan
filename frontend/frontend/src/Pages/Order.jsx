import { useState, useEffect } from "react";
import { API } from "../api";
import "./Order.css";

export default function Order() {
  const [orderHistory, setOrderHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await API.get("/orders");
      // Optionally reverse so newest orders show first
      setOrderHistory(res.data.reverse());
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };
  const meds = [
    {
      _id: "1",
      name: "Metformin",
      type: "Sugar Tablet",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "2",
      name: "Atenolol",
      type: "BP Tablet",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "6",
      name: "Dapagliflozin",
      type: "Sugar Tablet",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "7",
      name: "Lisinopril",
      type: "BP Tablet",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "8",
      name: "Cough Syrup",
      type: "Liquid",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "9",
      name: "Crocin Drops",
      type: "Children",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      _id: "10",
      name: "Dog Deworming",
      type: "Veterinary",
      image: "https://cdn-icons-png.flaticon.com/512/616/616408.png"
    }
  ];

  const handleOrder = async (med) => {
    try {
      await API.post("/orders", { name: med.name, quantity: 1 });
      alert(`Successfully ordered ${med.name}!`);
      fetchOrders(); // Refresh order history
    } catch (err) {
      console.error("Order failed:", err);
      alert("Failed to place order. Please try again.");
    }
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

        {loading && <p>Loading orders...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && orderHistory.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          !loading && orderHistory.map((o, i) => (
            <div key={o.id || i} className="history-item">
              <p><strong>{o.name}</strong></p>
              <p>Qty: {o.quantity}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}