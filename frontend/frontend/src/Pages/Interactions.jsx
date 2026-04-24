import { useEffect, useState } from "react";
import "./Interactions.css";

export default function Interactions() {
  const [interactions, setInteractions] = useState([]);

  // ✅ USER MEDICINES (can later come from API)
  const medicines = [
    { name: "Paracetamol" },
    { name: "Ibuprofen" },
    { name: "Aspirin" },
    { name: "Metformin" },
    { name: "Omeprazole" },
    { name: "Clopidogrel" },
    { name: "Hydroxychloroquine" },
    { name: "Azithromycin" }
  ];

  // ✅ INTERACTION DATABASE
  const interactionDB = [
    {
      drug1: "Aspirin",
      drug2: "Ibuprofen",
      severity: "moderate",
      description: "Ibuprofen may reduce the anti-platelet effect of Aspirin."
    },
    {
      drug1: "Metformin",
      drug2: "Alcohol",
      severity: "major",
      description: "Increases risk of lactic acidosis."
    },
    {
      drug1: "Warfarin",
      drug2: "Aspirin",
      severity: "major",
      description: "High risk of bleeding."
    },
    {
      drug1: "Omeprazole",
      drug2: "Clopidogrel",
      severity: "moderate",
      description: "Reduces effectiveness of Clopidogrel."
    },
    {
      drug1: "Hydroxychloroquine",
      drug2: "Azithromycin",
      severity: "major",
      description: "May cause serious heart rhythm problems."
    }
  ];
  
  // ✅ MATCH LOGIC
  useEffect(() => {
    const userDrugs = medicines.map((m) => m.name);

    const found = interactionDB.filter(
      (item) =>
        userDrugs.includes(item.drug1) &&
        userDrugs.includes(item.drug2)
    );

    setInteractions(found);
  }, []);

  // ✅ RISK SCORE
  const riskScore =
    interactions.filter((i) => i.severity === "major").length * 3 +
    interactions.filter((i) => i.severity === "moderate").length * 2;

  return (
    <div className="interaction-page">

      {/* HEADER */}
      <div className="header">
        <h1>⚠️ Drug Interaction Analyzer</h1>
        <p>Automatic detection from your medicines</p>
      </div>

      {/* RISK BAR */}
      <div className="risk-box">
        <h3>Risk Score</h3>
        <div className="risk-bar">
          <div
            className="risk-fill"
            style={{ width: `${Math.min(riskScore * 20, 100)}%` }}
          ></div>
        </div>
        <span>{riskScore} Points</span>
      </div>

      {/* RESULTS */}
      {interactions.length === 0 ? (
        <div className="empty">✅ No interactions found</div>
      ) : (
        interactions.map((item, index) => (
          <div key={index} className={`card ${item.severity}`}>
            
            <div className="card-header">
              <strong>{item.drug1} + {item.drug2}</strong>
              <span className={`badge ${item.severity}`}>
                {item.severity}
              </span>
            </div>

            <p>{item.description}</p>

          </div>
        ))
      )}
    </div>
  );
}