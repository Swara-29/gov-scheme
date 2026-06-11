import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import Home from "./pages/Home";
import Schemes from "./pages/Schemes";
import Applications from "./pages/Applications";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import VoiceSearchPage from "./pages/VoiceSearchPage";
import Aadhaar from "./components/Aadhaar";

function AppRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="schemes" element={<Schemes />} />
          <Route path="applications" element={<Applications />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="voice" element={<VoiceSearchPage />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="analytics" element={<AnalyticsDashboard />} />
          <Route path="aadhaar" element={<Aadhaar />} />
          <Route path="aadhaar-upload" element={<Navigate to="/aadhaar" replace />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

function App() {
  return <AppRoutes />;
}

export default App;
