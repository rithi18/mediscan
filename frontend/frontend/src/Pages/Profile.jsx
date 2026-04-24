import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import "./Profile.css";

export default function Profile() {
  const { user } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    image: user?.image || "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      setForm({ ...form, image: url });
    }
  };

  const handleSave = () => {
    if (!form.name || !form.email) {
      setMessage("⚠️ Fill all fields");
      return;
    }

    if (!form.email.includes("@")) {
      setMessage("⚠️ Invalid email");
      return;
    }

    const updatedUser = { ...user, ...form };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setMessage("✅ Profile updated!");
    setIsOpen(false);

    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="profile-container">

      {/* TOAST */}
      {message && <div className="toast">{message}</div>}

      {/* PROFILE CARD */}
      <div className="profile-card-main">

        <div className="avatar-lg">
          {preview || form.image ? (
            <img src={preview || form.image} alt="profile" />
          ) : (
            form.name.charAt(0).toUpperCase()
          )}
        </div>

        <h2>{form.name}</h2>
        <p>{form.email}</p>

        <button className="edit-btn" onClick={() => setIsOpen(true)}>
          ✏️ Edit Profile
        </button>

      </div>

      {/* MODAL */}
      {isOpen && (
        <div className="modal">
          <div className="modal-content">

            <h3>Edit Profile</h3>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />

            <input type="file" onChange={handleImage} />

            <div className="modal-actions">
              <button onClick={handleSave} className="save-btn">
                Save
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}