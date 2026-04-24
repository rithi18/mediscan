import { useEffect, useState } from "react";
import "./Reminders.css";

export default function Reminders() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const sampleData = [
  /* ===== EXISTING 5 ===== */
  {
    _id: "m1",
    name: "Metformin",
    type: "Sugar Tablet",
    quantity: 15,
    boughtDate: "2026-03-24"
  },
  {
    _id: "m2",
    name: "Glibenclamide",
    type: "Sugar Tablet",
    quantity: 10,
    boughtDate: "2026-03-28"
  },
  {
    _id: "m3",
    name: "Amlodipine",
    type: "BP Tablet",
    quantity: 20,
    boughtDate: "2026-03-20"
  },
  {
    _id: "m4",
    name: "Losartan",
    type: "BP Tablet",
    quantity: 12,
    boughtDate: "2026-03-26"
  },
  {
    _id: "m5",
    name: "Telmisartan",
    type: "BP Tablet",
    quantity: 14,
    boughtDate: "2026-03-25"
  },

  /* ===== NEW 10 ===== */

  {
    _id: "m6",
    name: "Glimepiride",
    type: "Sugar Tablet",
    quantity: 14,
    boughtDate: "2026-03-25" // ⚠️ near finish
  },
  {
    _id: "m7",
    name: "Pioglitazone",
    type: "Sugar Tablet",
    quantity: 12,
    boughtDate: "2026-03-27" // ⚠️ near finish
  },
  {
    _id: "m8",
    name: "Sitagliptin",
    type: "Sugar Tablet",
    quantity: 20,
    boughtDate: "2026-04-01"
  },
  {
    _id: "m9",
    name: "Vildagliptin",
    type: "Sugar Tablet",
    quantity: 15,
    boughtDate: "2026-03-29"
  },
  {
    _id: "m10",
    name: "Insulin Tablet",
    type: "Sugar Tablet",
    quantity: 10,
    boughtDate: "2026-03-30"
  },

  {
    _id: "m11",
    name: "Atenolol",
    type: "BP Tablet",
    quantity: 14,
    boughtDate: "2026-03-25" // ⚠️ near finish
  },
  {
    _id: "m12",
    name: "Enalapril",
    type: "BP Tablet",
    quantity: 10,
    boughtDate: "2026-03-28" // ⚠️ near finish
  },
  {
    _id: "m13",
    name: "Ramipril",
    type: "BP Tablet",
    quantity: 18,
    boughtDate: "2026-03-30"
  },
  {
    _id: "m14",
    name: "Bisoprolol",
    type: "BP Tablet",
    quantity: 16,
    boughtDate: "2026-04-02"
  },
  {
    _id: "m15",
    name: "Hydrochlorothiazide",
    type: "BP Tablet",
    quantity: 12,
    boughtDate: "2026-03-27" // ⚠️ near finish
  }
];

    const today = new Date();

    const reminderList = sampleData
      .map((med) => {
        const bought = new Date(med.boughtDate);

        const daysUsed = Math.floor(
          (today - bought) / (1000 * 60 * 60 * 24)
        );

        const remaining = med.quantity - daysUsed;

        return {
          ...med,
          remaining
        };
      })
      .filter((med) => med.remaining <= 5); // 🔥 trigger condition

    setAlerts(reminderList);
  }, []);

  return (
    <div className="reminders-page">

      <h1>🔔 Refill Reminders</h1>

      {alerts.length === 0 ? (
        <p className="no-data">No medicines need refill ✅</p>
      ) : (
        <div className="reminder-grid">
          {alerts.map((m) => (
            <div key={m._id} className="reminder-card">

              <h3>{m.name}</h3>

              <p className="type">{m.type}</p>

              <p className="warning">
                ⚠️ Only {m.remaining} tablets left
              </p>

              <p className="action">
                Please order now!
              </p>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}