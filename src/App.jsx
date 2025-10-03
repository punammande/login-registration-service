import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
// Remove ConfirmSignup import since it's now integrated into Signup
// import ConfirmSignup from "./pages/ConfirmSignup";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./routes/PrivateRoute";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* Remove confirm route since it's now integrated into signup */}
          {/* <Route path="/confirm" element={<ConfirmSignup />} /> */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}