// src/components/NavItem.js
import React from "react";
import { NavLink } from "react-router-dom";

const NavItem = ({ to, label }) => (
  <NavLink
    to={to}
    style={({ isActive }) => ({
      textDecoration: "none",
      display: "block",
      padding: "8px 10px",
      borderRadius: 999,
      background: isActive ? "#000" : "transparent",
      color: isActive ? "#fff" : "#111",
      cursor: "pointer",
      fontSize: 14,
    })}
  >
    {label}
  </NavLink>
);

export default NavItem;
