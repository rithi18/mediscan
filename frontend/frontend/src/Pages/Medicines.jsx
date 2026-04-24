import { useState } from "react";
import "./Medicines.css";

export default function Medicines() {

  const [medicines] = useState([
    { id: 1, name: "Paracetamol", dosage: "500mg", expiry: "2026-05-01", status: "safe" },
    { id: 2, name: "Ibuprofen", dosage: "400mg", expiry: "2025-12-10", status: "expiring" },
    { id: 3, name: "Amoxicillin", dosage: "250mg", expiry: "2024-08-20", status: "expired" },
    { id: 4, name: "Cetirizine", dosage: "10mg", expiry: "2026-02-15", status: "safe" },
    { id: 5, name: "Aspirin", dosage: "75mg", expiry: "2025-06-30", status: "expiring" },
    { id: 6, name: "Metformin", dosage: "500mg", expiry: "2027-01-01", status: "safe" },
    { id: 7, name: "Atorvastatin", dosage: "20mg", expiry: "2025-09-18", status: "expiring" },
    { id: 8, name: "Omeprazole", dosage: "40mg", expiry: "2024-11-11", status: "expired" },
    { id: 9, name: "Azithromycin", dosage: "500mg", expiry: "2026-03-22", status: "safe" },
    { id: 10, name: "Vitamin D", dosage: "1000 IU", expiry: "2027-07-07", status: "safe" },
    { id: 11, name: "Dolo 650", dosage: "650mg", expiry: "2026-09-10", status: "safe" },
  { id: 12, name: "Pantoprazole", dosage: "40mg", expiry: "2025-11-05", status: "expiring" },
  { id: 13, name: "Levocetirizine", dosage: "5mg", expiry: "2026-04-18", status: "safe" },
  { id: 14, name: "Insulin", dosage: "10ml", expiry: "2024-06-01", status: "expired" },
  { id: 15, name: "Losartan", dosage: "50mg", expiry: "2025-08-25", status: "expiring" },
  { id: 16, name: "Clopidogrel", dosage: "75mg", expiry: "2027-02-14", status: "safe" },
  { id: 17, name: "Hydroxychloroquine", dosage: "200mg", expiry: "2026-01-30", status: "safe" },
  { id: 18, name: "Ranitidine", dosage: "150mg", expiry: "2024-10-12", status: "expired" },
  { id: 19, name: "Montelukast", dosage: "10mg", expiry: "2025-07-19", status: "expiring" },
  { id: 20, name: "Cough Syrup", dosage: "100ml", expiry: "2026-12-01", status: "safe" }

  ]);

  

  const badgeColor = (status) => {
    if (status === "expired") return "red";
    if (status === "expiring") return "orange";
    return "green";
  };

  return (
    <div className="med-container">

      <h1 className="title">All Medicines 💊</h1>

      <div className="med-grid">
        {medicines.map((med) => (
          <div key={med.id} className="med-card">

            <h3>{med.name}</h3>

            <p><b>Dosage:</b> {med.dosage}</p>
            <p><b>Expiry:</b> {med.expiry}</p>

            <span className={`badge ${badgeColor(med.status)}`}>
              {med.status}
            </span>

          </div>
        ))}
      </div>

    </div>
  );
}