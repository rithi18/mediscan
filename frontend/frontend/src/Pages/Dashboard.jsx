import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API } from "../api";
import { format, differenceInDays } from "date-fns";
import { ScanLine, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";
import {
  PieChart, Pie, Cell, Tooltip,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis
} from "recharts";
import "./Dashboard.css";

/* Badge */
function ExpiryBadge({ status, expiryDate }) {
  const days = expiryDate
    ? differenceInDays(new Date(expiryDate), new Date())
    : 0;

  if (status === "expired")
    return <span className="badge badge-expired">Expired</span>;

  if (status === "expiring_soon")
    return <span className="badge badge-expiring">Expires in {days}d</span>;

  return <span className="badge badge-safe">Safe</span>;
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    expiringSoon: 0,
    expired: 0,
    safe: 0,
  });

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 FILTER
  const [filterMember, setFilterMember] = useState("all");

  // 🔥 COUNTDOWN FUNCTION
  const getCountdown = (date) => {
    const days = differenceInDays(new Date(date), new Date());

    if (days < 0) return "Expired ❌";
    if (days === 0) return "Today ⚠️";
    return `${days} days left`;
  };

  /* FETCH DATA */
  useEffect(() => {
    API.get("/medicines")
      .then((res) => {
        let data = res.data.data || res.data || [];

        if (data.length === 0) {
          data = [
            { id: 1, name: "Zincovit", expiryDate: "2026-08-05", memberId: 1 },
            { id: 2, name: "Paracetamol", expiryDate: "2026-06-01", memberId: 2 },
            { id: 3, name: "Atenolol", expiryDate: "2026-05-10", memberId: 1 },
            { id: 4, name: "Metformin", expiryDate: "2026-04-20", memberId: 2 },
            { id: 5, name: "Crocin", expiryDate: "2026-03-30", memberId: 1 }
          ];
        }

        const total = data.length;
        const today = new Date();

        let expired = 0;
        let expiringSoon = 0;
        let safe = 0;

        data.forEach((med) => {
          const expDate = med.expiryDate
            ? new Date(med.expiryDate)
            : new Date();

          const diff = (expDate - today) / (1000 * 60 * 60 * 24);

          if (diff < 0) expired++;
          else if (diff <= 7) expiringSoon++;
          else safe++;
        });

        setStats({ total, expired, expiringSoon, safe });
        setMedicines(data.slice(0, 6));
      })
      .catch(() => toast.error("Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, []);

  const iconFor = (status) =>
    status === "expired" ? "🔴" : status === "expiring_soon" ? "🟡" : "🟢";

  const pieData = [
    { name: "Safe", value: stats.safe || 3 },
    { name: "Expiring", value: stats.expiringSoon || 6 },
    { name: "Expired", value: stats.expired || 2 },
  ];

  const barData = [
    { name: "Total", value: stats.total || 11 },
    { name: "Safe", value: stats.safe || 3 },
    { name: "Expiring", value: stats.expiringSoon || 6 },
    { name: "Expired", value: stats.expired || 2 },
  ];

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            DRUG DATA CACHED SAFE TO SCAN ⚕️
          </h1>
          <p className="page-sub">
            Here's your family medicine cabinet overview
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => navigate("/scan")}>
          <ScanLine size={16} /> Scan Medicine
        </button>
      </div>

      {/* 🔥 FILTER DROPDOWN */}
      <div style={{ marginBottom: "15px" }}>
        <select
          value={filterMember}
          onChange={(e) => setFilterMember(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Members</option>
          <option value="1">Member 1</option>
          <option value="2">Member 2</option>
        </select>
      </div>

      {/* STATS */}
      <div className="stats-wrapper">
        <div className="stat-grid">

          <div className="stat-card total">
            <div className="stat-icon">💊</div>
            <div>
              <div className="stat-label">Total Medicines</div>
              <div className="stat-value">{stats.total}</div>
            </div>
          </div>

          <div className="stat-card safe">
            <div className="stat-icon">🟢</div>
            <div>
              <div className="stat-label">Safe</div>
              <div className="stat-value">{stats.safe}</div>
            </div>
          </div>

          <div className="stat-card expiring">
            <div className="stat-icon">🟡</div>
            <div>
              <div className="stat-label">Expiring Soon</div>
              <div className="stat-value">{stats.expiringSoon}</div>
            </div>
          </div>

          <div className="stat-card expired">
            <div className="stat-icon">🔴</div>
            <div>
              <div className="stat-label">Expired</div>
              <div className="stat-value">{stats.expired}</div>
            </div>
          </div>

        </div>
      </div>

      {/* 🔥 CHARTS */}
<div className="charts-grid">

  {/* PIE CHART */}
  <div className="chart-card">
    <h3>Medicine Status</h3>

    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            outerRadius={90}
            label
          >
            <Cell fill="#22c55e" />
            <Cell fill="#f59e0b" />
            <Cell fill="#ef4444" />
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>

  {/* BAR CHART */}
  <div className="chart-card">
    <h3>Overview</h3>

    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            <Cell fill="#3b82f6" />
            <Cell fill="#22c55e" />
            <Cell fill="#f59e0b" />
            <Cell fill="#ef4444" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>

</div>

      {/* URGENT */}
      <div className="card">
        <div className="card-header">
          <h2>
            {stats.expiringSoon + stats.expired > 0 ? (
              <span className="warning">
                <AlertTriangle size={18} />
                Needs Attention ({stats.expiringSoon + stats.expired})
              </span>
            ) : (
              "All medicines are safe ✓"
            )}
          </h2>
        </div>

        {loading ? (
          <div className="loader-center">
            <div className="spinner" />
          </div>
        ) : (
          medicines
            .filter((med) =>
              filterMember === "all"
                ? true
                : String(med.memberId) === filterMember
            )
            .map((med) => {
              const days = differenceInDays(new Date(med.expiryDate), new Date());

              const status =
                days < 0 ? "expired" : days <= 7 ? "expiring_soon" : "safe";

              const isExpired = status === "expired";

              return (
                <div
                  key={med.id}
                  className="medicine-item"
                  style={{
                    border: isExpired ? "1px solid #ef4444" : "",
                    background: isExpired ? "rgba(239,68,68,0.1)" : ""
                  }}
                >
                  <div>{iconFor(status)}</div>

                  <div>
                    <div>{med.name}</div>

                    <div>
                      Member {med.memberId} ·{" "}
                      {format(new Date(med.expiryDate), "MMM yyyy")}
                    </div>

                    {/* 🔥 COUNTDOWN */}
                    <div style={{ fontSize: "12px", color: "#22c55e" }}>
                      ⏳ {getCountdown(med.expiryDate)}
                    </div>
                  </div>

                  <ExpiryBadge status={status} expiryDate={med.expiryDate} />
                </div>
              );
            })
        )}
      </div>

    </div>
  );
}