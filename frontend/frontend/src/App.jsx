import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Layout from "./Pages/Layout";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Scanner from "./Pages/Scanner";
import Medicines from "./Pages/Medicines";
import Family from "./Pages/Family";
import Interactions from "./Pages/Interactions";
import Notification from "./Pages/Notification";
import Reminders from "./Pages/Reminders";
import Order from "./Pages/Order";
import Delivery from "./Pages/Delivery";
import About from "./Pages/About";
import Profile from "./Pages/Profile";
import Rewards from "./Pages/Rewards";


function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : children;
}
export default function App() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      {/* PROTECTED */}
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="scan" element={<Scanner />} />
        <Route path="medicines" element={<Medicines />} />
        <Route path="family" element={<Family />} />
        <Route path="interactions" element={<Interactions />} />
        <Route path="notification" element={<Notification />} />
        <Route path="reminders" element={<Reminders />} />    
        <Route path="order" element={<Order />} /> 
        <Route path="delivery" element={<Delivery />} />
        <Route path="rewards" element={<Rewards />} />
        <Route path="about" element={<About />} />
        <Route path="profile" element={<Profile />} />
        </Route>

      {/* FIXED */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}