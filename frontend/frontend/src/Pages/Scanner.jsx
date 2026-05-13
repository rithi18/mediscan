import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import { API } from "../api";
import toast from "react-hot-toast";
import { Upload, CheckCircle, RefreshCw } from "lucide-react";
import "./Scanner.css";

export default function Scanner() {
  const [step, setStep] = useState("upload");
  const [preview, setPreview] = useState(null);
  const [medicine, setMedicine] = useState(null);
  const [members, setMembers] = useState([]);
  const [savedMedicines, setSavedMedicines] = useState([]);

  const [form, setForm] = useState({
    name: "",
    generic: "",
    dosage: "",
    notes: "",
    memberId: "",
    expiryDate: "",
    quantity: ""
  });

  /* =========================
     FETCH FAMILY MEMBERS
  ========================= */
  useEffect(() => {
    API.get("/family")
      .then((r) => {
        setMembers(r.data.data);
        if (r.data.data.length > 0) {
          setForm((f) => ({ ...f, memberId: r.data.data[0]._id }));
        }
      })
      .catch(() => { });
  }, []);

  /* =========================
     MEDICINE DATABASE
  ========================= */
  const medicineDB = {
    zincovit: {
      name: "Zincovit",
      type: "Multivitamin",
      use: "Boosts immunity",
      dosage: "Once daily",
      sideEffects: "Mild nausea"
    },
    paracetamol: {
      name: "Paracetamol",
      type: "Fever",
      use: "Reduces fever",
      dosage: "Twice daily",
      sideEffects: "Rare"
    }
  };

  /* =========================
     IMAGE DROP + SCAN
  ========================= */
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      return toast.error("File too large (max 2MB)");
    }

    setPreview(URL.createObjectURL(file));
    setStep("scanning");

    const formData = new FormData();
    formData.append("image", file);

    try {
      console.log("API CALL START");

      const res = await API.post("/scan", formData); // baseURL already has /api

      console.log("RESPONSE:", res.data);

      // Populate detected medicine details for UI
      setMedicine({
        name: res.data.name,
        use: res.data.use,
        sideEffects: res.data.sideEffects,
        type: "Scanned Medicine",
        dosage: "Refer to prescription"
      });

      // Pre-fill the save form
      setForm((f) => ({
        ...f,
        name: res.data.name,
        notes: res.data.use
      }));

      setStep("confirm");

    } catch (err) {
      console.log("ERROR:", err);
      alert("API failed");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1
  });

  /* =========================
     SAVE MEDICINE
  ========================= */
  const handleSave = async () => {
    try {
      await API.post("/medicines", form);
      toast.success("Medicine saved!");
      // Add to the visible saved list and go back to upload
      setSavedMedicines((prev) => [
        { name: form.name, dosage: form.dosage, notes: form.notes, id: Date.now() },
        ...prev
      ]);
      setForm({ name: "", generic: "", dosage: "", notes: "", memberId: form.memberId, expiryDate: "", quantity: "" });
      setStep("upload");
    } catch {
      toast.error("Error saving");
    }
  };

  const reset = () => {
    setStep("upload");
    setPreview(null);
    setMedicine(null);
  };
  /* =========================
     UI
  ========================= */
  return (
    <div className="fade-in">
      <h1 className="page-title">📷 Scan Medicine</h1>

      {/* UPLOAD */}
      {step === "upload" && (
        <>
          <div {...getRootProps()} className="scan-zone">
            <input {...getInputProps()} />
            <p>Drag & drop or click to upload</p>
          </div>
          <button className="btn-primary" onClick={() => setStep("manual")}>
            Add details manually
          </button>
        </>
      )}

      {/* MANUAL ENTRY */}
      {step === "manual" && (
        <div className="card manual-form">
          <h3 style={{ color: "#000", marginTop: 0 }}>✍️ Manual Entry</h3>
          <div className="form-group" style={{ marginTop: 10 }}>
            <input
              className="form-input"
              placeholder="Medicine Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <input
              className="form-input"
              placeholder="Dosage"
              value={form.dosage}
              onChange={(e) => setForm({ ...form, dosage: e.target.value })}
            />
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <input
              className="form-input"
              placeholder="Notes / Use"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          <div style={{ marginTop: 15 }}>
            <button className="btn-primary" onClick={handleSave}>
              Save Medicine
            </button>
            <button
              className="btn-primary"
              style={{ marginLeft: 10, borderColor: "#ef4444", color: "#ef4444" }}
              onClick={() => setStep("upload")}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* SCANNING */}
      {step === "scanning" && (
        <div className="card">
          <p>Scanning...</p>
          {preview && <img src={preview} alt="preview" />}
        </div>
      )}

      {/* CONFIRM */}
      {step === "confirm" && (
        <div className="card">
          {/* 🔥 DETECTED MEDICINE */}
          {medicine && (
            <div className="card" style={{ marginBottom: 20 }}>
              <h3>🧾 Detected Medicine</h3>
              <p><b>Name:</b> {medicine.name}</p>
              <p><b>Type:</b> {medicine.type}</p>
              <p><b>Use:</b> {medicine.use}</p>
              <p><b>Dosage:</b> {medicine.dosage}</p>
              <p><b>Side Effects:</b> {medicine.sideEffects}</p>
            </div>
          )}

        </div>
      )}

      {/* DONE */}
      {step === "done" && (
        <div className="card">
          <CheckCircle /> Saved successfully
          <button onClick={reset}>Scan Again</button>
        </div>
      )}

      {/* SAVED MEDICINES LIST */}
      {savedMedicines.length > 0 && (
        <div className="saved-list">
          <h3 className="saved-list-title">✅ Saved Medicines</h3>
          {savedMedicines.map((med) => (
            <div key={med.id} className="saved-item">
              <div className="saved-item-icon">💊</div>
              <div className="saved-item-info">
                <p className="saved-item-name">{med.name}</p>
                {med.dosage && <p className="saved-item-detail">Dosage: {med.dosage}</p>}
                {med.notes && <p className="saved-item-detail">Notes: {med.notes}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}