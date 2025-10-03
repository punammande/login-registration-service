import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const doLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-xl font-semibold">Estimation App</Link>
          <Link to="/dashboard" className="text-sm text-gray-600">Dashboard</Link>
        </div>

        <div>
          {!user ? (
            <div className="flex items-center space-x-3">
              <Link to="/login" className="text-sm text-blue-600">Login</Link>
              <Link to="/signup" className="text-sm text-blue-600">Sign up</Link>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-700">{user?.email || user?.user?.email}</span>
              <button onClick={doLogout} className="text-sm bg-red-600 text-white px-3 py-1 rounded">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
