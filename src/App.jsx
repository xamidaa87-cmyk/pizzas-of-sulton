import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layout/MainLayout.jsx";
import HomePage from "./components/homepage/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdminPage from "./pages/admin/AdminPage.jsx";
import BranchPage from "./pages/admin/BranchPage.jsx";
import WorkerPage from "./pages/worker/WorkerPage.jsx";
import { getRole } from "./request.js";

// Faqat shu rolga ruxsat, aks holda login sahifasiga
function Protected({ role, children }) {
  return getRole() === role ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/admin"
        element={
          <Protected role="admin">
            <AdminPage />
          </Protected>
        }
      />
      <Route
        path="/admin/branch/:id"
        element={
          <Protected role="admin">
            <BranchPage />
          </Protected>
        }
      />
      <Route
        path="/worker"
        element={
          <Protected role="worker">
            <WorkerPage />
          </Protected>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
