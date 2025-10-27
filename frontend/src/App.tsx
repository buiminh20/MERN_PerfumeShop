import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Pages
import Homepage from "./landing/user/Homepage";
import Login from "./auth/login/login";
import Register from "./auth/register/register";
import PerfumeDetail from "./landing/user/PerfumeDetail";
import Profile from "./landing/user/Profile";
import ChangePassword from "./auth/changePassword/ChangePassword";

// Admin Pages
import AdminDashboard from "./landing/admin/Dashboard";
import AdminPerfumes from "./landing/admin/component/AdminPerfumes";
import AdminBrands from "./landing/admin/component/AdminBrands";
import AdminCollectors from "./landing/admin/component/AdminCollectors";
import { useAuth } from "./hook/useAuth";

// Auth Hook
// import { useAuth } from "./hooks/useAuth";

// ============================================
// 🛡️ PROTECTED ROUTE COMPONENT
// ============================================
interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  adminOnly?: boolean;
  redirectTo?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = false,
  adminOnly = false,
  redirectTo = "/login",
}) => {
  const user = useAuth();

  // If authentication is required but user is not logged in
  if (requireAuth && !user) {
    return <Navigate to={redirectTo} replace />;
  }

  // If admin access is required but user is not admin
  if (adminOnly && (!user || !user.isAdmin)) {
    return <Navigate to="/" replace />;
  }

  // If user is logged in and tries to access login/register
  if (
    !requireAuth &&
    user &&
    (redirectTo === "/" || redirectTo === "/admin/dashboard")
  ) {
    if (user.isAdmin) {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// ============================================
// 📱 MAIN APP COMPONENT
// ============================================
function App() {
  return (
    <>
      {/* Toast Container with Custom Styling */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        style={{
          zIndex: 9999,
        }}
        toastClassName="custom-toast"
        bodyClassName="custom-toast-body"
      />

      {/* Custom Toast Styles */}
      <style>{`
        .custom-toast {
          border-radius: 12px;
          font-family: system-ui, -apple-system, sans-serif;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }
        .custom-toast-body {
          font-weight: 500;
          padding: 4px;
        }
        .Toastify__toast--success {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }
        .Toastify__toast--error {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
        }
        .Toastify__toast--warning {
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
        }
        .Toastify__toast--info {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
        }
      `}</style>

      <Router>
        <Routes>
          {/* ============================================ */}
          {/* PUBLIC ROUTES */}
          {/* ============================================ */}
          <Route path="/" element={<Homepage />} />
          <Route path="/perfume/:id" element={<PerfumeDetail />} />

          {/* ============================================ */}
          {/* AUTH ROUTES (Redirect if already logged in) */}
          {/* ============================================ */}
          <Route
            path="/login"
            element={
              <ProtectedRoute redirectTo="/">
                <Login />
              </ProtectedRoute>
            }
          />
          <Route
            path="/register"
            element={
              <ProtectedRoute redirectTo="/">
                <Register />
              </ProtectedRoute>
            }
          />

          {/* ============================================ */}
          {/* USER PROTECTED ROUTES */}
          {/* ============================================ */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute requireAuth={true}>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/change-password"
            element={
              <ProtectedRoute requireAuth={true}>
                <ChangePassword />
              </ProtectedRoute>
            }
          />

          {/* ============================================ */}
          {/* ADMIN PROTECTED ROUTES */}
          {/* ============================================ */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requireAuth={true} adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/perfumes"
            element={
              <ProtectedRoute requireAuth={true} adminOnly={true}>
                <AdminPerfumes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/brands"
            element={
              <ProtectedRoute requireAuth={true} adminOnly={true}>
                <AdminBrands />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/collectors"
            element={
              <ProtectedRoute requireAuth={true} adminOnly={true}>
                <AdminCollectors />
              </ProtectedRoute>
            }
          />

          {/* ============================================ */}
          {/* 404 NOT FOUND */}
          {/* ============================================ */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
