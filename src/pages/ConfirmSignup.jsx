import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ConfirmSignup() {
  const { confirm } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", confirmation_code: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Debug logging
    console.log("Form data before sending:", form);
    console.log("Form data JSON:", JSON.stringify(form));
    
    try {
      const result = await confirm(form);
      console.log("Confirm result:", result);
      alert("Account confirmed. You can now sign in.");
      navigate("/login");
    } catch (err) {
      console.error("Confirmation error:", err);
      console.error("Error response:", err?.response?.data);
      console.error("Error details:", err?.response?.data?.detail);
      console.error("Error details stringified:", JSON.stringify(err?.response?.data?.detail, null, 2));
      
      // Show detailed error message
      let errorMessage = "Confirmation failed";
      if (err?.response?.data?.detail) {
        if (Array.isArray(err.response.data.detail)) {
          errorMessage = err.response.data.detail.map(d => d.msg || d).join(", ");
        } else {
          errorMessage = err.response.data.detail;
        }
      } else if (err?.response?.data?.message) {
        errorMessage = err.response.data.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Confirm Account</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          type="email"
          placeholder="Email"
          className="w-full border px-3 py-2 rounded"
        />
        <input
          required
          value={form.confirmation_code}
          onChange={(e) => setForm({ ...form, confirmation_code: e.target.value })}
          placeholder="Confirmation code"
          className="w-full border px-3 py-2 rounded"
        />
        <button disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded">
          {loading ? "Confirming…" : "Confirm"}
        </button>
      </form>
    </div>
  );
}