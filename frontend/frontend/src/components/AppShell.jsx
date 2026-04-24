import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { API } from '../contex/AuthContext';
import {
  LayoutDashboard, Pill, ScanLine, Users, AlertTriangle, Bell, LogOut
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/medicines', label: 'Medicines', icon: Pill },
  { path: '/scan', label: 'Scan Label', icon: ScanLine },
  { path: '/family', label: 'Family', icon: Users },
  { path: '/interactions', label: 'Interactions', icon: AlertTriangle },
  { path: '/notifications', label: 'Notifications', icon: Bell },
];

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    API.get('/notifications').then(r => setUnreadCount(r.data.unreadCount || 0)).catch(() => {});
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">💊</div>
          <span className="logo-text">MediScan</span>
        </div>

        {navItems.map(({ path, label }) => (
          <button
            key={path}
            className={`nav-link ${location.pathname === path ? 'active' : ''}`}
            onClick={() => navigate(path)}
          >
            <Icon size={18} />
            <span>{label}</span>
            {label === 'Notifications' && unreadCount > 0 && (
              <span className="notif-badge" style={{ marginLeft: 'auto' }}>{unreadCount}</span>
            )}
          </button>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          <div style={{ padding: '8px 12px', marginBottom: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{user?.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user?.email}</div>
          </div>
          <button className="nav-link" onClick={logout} style={{ color: 'var(--red)' }}>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}