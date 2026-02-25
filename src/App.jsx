import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import PlanDetail from "./pages/PlanDetail.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PlanForm from "./pages/PlanForm.jsx";
import MyBookings from "./pages/MyBookings.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="container">
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/plans/:id" element={<PlanDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Privadas */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/plans/new"
            element={
              <ProtectedRoute>
                <PlanForm mode="create" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/plans/:id/edit"
            element={
              <ProtectedRoute>
                <PlanForm mode="edit" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <span>Planazo • MVP Full-Stack</span>
      </footer>
    </div>
  );
}