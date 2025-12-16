// src/components/StatsCard.js
import React from "react";
import { cardStyle } from "../styles/ui";

const StatsCard = ({ title, value, subtitle }) => {
  return (
    <div style={{ ...cardStyle }}>
      <div style={{ fontSize: 12, color: "#777", marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 600 }}>{value}</div>
      {subtitle && (
        <div style={{ fontSize: 12, color: "#0a7", marginTop: 4 }}>{subtitle}</div>
      )}
    </div>
  );
};

export default StatsCard;
