import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Layout.css";
import Navbar from "./Navbar";
export default function Layout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div className="layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">💊 MediScan</h2>

        <button onClick={() => navigate("/")}>🏠 Dashboard</button>
        <button onClick={() => navigate("/scan")}>📷 Scan</button>
        <button onClick={() => navigate("/family")}>👨‍👩‍👧 Family</button>
        <button onClick={() => navigate("/interactions")}>⚠️ Interactions</button>
        <button onClick={() => navigate("/notification")}>🔔 Notification</button>
        <button onClick={() => navigate("/reminders")}>🎗️ Reminders</button>
        <button onClick={() => navigate("/order")}>🛒 Order</button>
        <button onClick={() => navigate("/delivery")}>📦 Delivery</button>
        <button onClick={() => navigate("/rewards")}>🏆 Rewards</button>
        <button onClick={() => navigate("/about")}>ℹ️ About</button>
        <button onClick={() => navigate("/profile")}>👤 Profile</button>
        
<div className="sidebar-bottom">
    <button
      className="logout-btn"
      onClick={() => {
        logout();
        navigate("/login");
      }}
    >
      🚪 Logout
    </button>
  </div>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* NAVBAR */}
        <div className="navbar">
          <h3>MEDICAL SCANNER WITH DRUG INTERACTION 💊</h3>
        </div>

        {/* PAGE CONTENT */}
        <div className="content">
          <Outlet />
        </div>

      </div>
    </div>
  );
}