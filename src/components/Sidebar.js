// src/components/Sidebar.js
import React from "react";
import NavItem from "./NavItem";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      style={{
        width: 220,
        borderRight: "1px solid #e5e5e5",
        padding: "20px 16px",
        background: "#fafafa",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        fontFamily: "system-ui",
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 18 }}>
        Fee App
      </div>
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontSize: 14,
        }}
      >
        <NavItem to="/home" label="Home" />
        <NavItem to="/dashboard" label="Dashboard" />
        <NavItem to="/fee-collection" label="Fee Collection" />
        <NavItem to="/students" label="Students" />
        <NavItem to="/add-student" label="Add Student" />
        <NavItem to="/manage-classes" label="Manage Class" />
      </nav>
      <button
        onClick={handleLogout}
        style={{
          marginTop: "auto",
          fontSize: 13,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "#555",
        }}
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
