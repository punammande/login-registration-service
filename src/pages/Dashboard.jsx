import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-3xl mx-auto mt-12 bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p className="mb-2">Welcome, <span className="font-medium">{user?.email || user?.user?.email}</span></p>

      <div className="mt-6">
        <p className="text-sm text-gray-600">This is a protected page. Your user payload (from /auth/me):</p>
        <pre className="mt-3 bg-gray-50 p-3 rounded text-xs overflow-auto">
          {JSON.stringify(user, null, 2)}
        </pre>
      </div>
    </div>
  );
}
