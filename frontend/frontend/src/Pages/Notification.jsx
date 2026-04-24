import { useEffect, useState } from "react";
import "./Notification.css";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const medicines = [
    { id: 1, name: "Paracetamol", expiry: "2026-05-01" },
    { id: 2, name: "Ibuprofen", expiry: "2025-12-10" },
    { id: 3, name: "Amoxicillin", expiry: "2024-08-20" },
    { id: 4, name: "Cetirizine", expiry: "2026-02-15" },
    { id: 5, name: "Aspirin", expiry: "2025-06-30" },
    { id: 6, name: "Metformin", expiry: "2027-01-01" },
    { id: 7, name: "Atorvastatin", expiry: "2025-09-18" },
    { id: 8, name: "Omeprazole", expiry: "2024-11-11" },
    { id: 9, name: "Azithromycin", expiry: "2026-03-22" },
    { id: 10, name: "Vitamin D", expiry: "2027-07-07" }
    
  ];
  
  useEffect(() => {
    const today = new Date();

    const alerts = medicines.map((med) => {
      const expDate = new Date(med.expiry);
      const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));

      // ❌ EXPIRED
      if (diffDays < 0) {
        return {
          id: med.id,
          type: "expired",
          title: `${med.name} has expired`,
          message: `Expired ${Math.abs(diffDays)} days ago. Do not use.`,
        };
      }

      // 🔴 VERY URGENT (0–7 days)
      if (diffDays <= 7) {
        return {
          id: med.id,
          type: "urgent",
          title: `${med.name} expiring VERY SOON`,
          message: `Only ${diffDays} day(s) left! Replace immediately.`,
        };
      }

      // 🟡 WARNING (8–30 days)
      if (diffDays <= 30) {
        return {
          id: med.id,
          type: "expiring",
          title: `${med.name} expiring soon`,
          message: `Expires in ${diffDays} days.`,
        };
      }

      return null;
    }).filter(Boolean);

    setNotifications(alerts);
  }, []);

  return (
    <div className="page-container">
      <h1>🔔 Notifications</h1>

      {notifications.length === 0 ? (
        <div className="card">All medicines are safe ✅</div>
      ) : (
        notifications.map((n) => (
          <div key={n.id} className={`card ${n.type}`}>
            <div className="notification-item">
              
              {/* ICON */}
              <div className="notification-icon">
                {n.type === "expired" && "❌"}
                {n.type === "urgent" && "🔴"}
                {n.type === "expiring" && "🟡"}
              </div>

              {/* CONTENT */}
              <div>
                <strong>{n.title}</strong>
                <p>{n.message}</p>
              </div>

            </div>
          </div>
        ))
      )}
    </div>
  );
}