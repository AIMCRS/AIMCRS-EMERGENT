import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import PrivateRoute from "@/components/auth/PrivateRoute";
import LoginPage from "@/pages/LoginPage";
import ControlDashboard from "@/pages/ControlDashboard";
import MobileApp from "@/pages/MobileApp";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <ControlDashboard />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/mobile" 
              element={
                <PrivateRoute allowedRoles={['driver', 'paramedic', 'rider']}>
                  <MobileApp />
                </PrivateRoute>
              } 
            />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </div>
    </AuthProvider>
  );
}

export default App;
