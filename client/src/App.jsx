import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import VoiceSearch from "./components/VoiceSearch";
import Aadhaar from "./components/Aadhaar";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-400 via-white to-green-500">
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="voice" element={<VoiceSearch />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="analytics" element={<AnalyticsDashboard />} />
          <Route path="aadhaar" element={<Aadhaar />} /> {/* ✅ This is required */}
          <Route path="aadhaar-upload" element={<Navigate to="/aadhaar" replace />} /> {/* Optional redirect */}
        </Route>
      </Routes>
    </div>
  );
}

export default App;
