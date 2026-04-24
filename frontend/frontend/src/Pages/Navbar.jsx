import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#111827",
      color: "white",
      padding: "20px"
    }}>
      <h2 style={{ marginBottom: "20px" }}>💊 MediScan</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/scan">Scan</Link>
        <Link to="/medicines">Medicines</Link>
        <Link to="/family">Family</Link>
        <Link to="/interactions">Interactions</Link>
        <Link to="/notifications">Notifications</Link>
      </div>

      <div style={{ marginTop: "20px" }}>
        <p>{user?.name}</p>
        <button onClick={() => {
          logout();
          navigate("/login");
        }}>
          Logout
        </button>
      </div>
    </div>
  );
}