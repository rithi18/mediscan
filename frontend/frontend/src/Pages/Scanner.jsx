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
      .catch(() => {});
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

  const res = await axios.post("http://localhost:5000/api/scan", formData);

  console.log("RESPONSE:", res.data);

  // 🔥 FORCE TEST
  setForm((f) => ({
    ...f,
    name: "Zincovit",
    generic: "Multivitamin",
    dosage: "Once daily",
    notes: "Boosts immunity"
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
      setStep("done");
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
        <div {...getRootProps()} className="scan-zone">
          <input {...getInputProps()} />
          <p>Drag & drop or click to upload</p>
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

          {/* FORM */}
          <input
            placeholder="Medicine Name"
            value={form.name}
            onChange={(e) =>
              setForm((f) => ({ ...f, name: e.target.value }))
            }
          />

          <input
            placeholder="Dosage"
            value={form.dosage}
            onChange={(e) =>
              setForm((f) => ({ ...f, dosage: e.target.value }))
            }
          />

          <button onClick={handleSave}>💾 Save</button>
        </div>
      )}

      {/* DONE */}
      {step === "done" && (
        <div className="card">
          <CheckCircle /> Saved successfully
          <button onClick={reset}>Scan Again</button>
        </div>
      )}
    </div>
  );
}