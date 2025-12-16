// src/pages/LoginPage.js
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Navigate } from "react-router-dom";
import { inputStyle, primaryButtonStyle } from "../styles/ui";

const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/home" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(form.email, form.password);
    if (!ok) setError("Invalid credentials");
    else navigate("/home");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui",
      }}
    >
      <div style={{ textAlign: "center", width: 360 }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 32 }}>
          Helping Hand
        </h1>
        <p style={{ fontSize: 16, marginBottom: 20 }}>Enter Login Details</p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 10 }}
        >
          <input
            type="email"
            placeholder="email@domain.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={inputStyle}
          />
          {error && <span style={{ color: "red", fontSize: 12 }}>{error}</span>}
          <button type="submit" style={primaryButtonStyle}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
