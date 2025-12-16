// src/components/SimpleBarChart.js
import React from "react";
import { cardStyle } from "../styles/ui";

const SimpleBarChart = ({ data, title }) => {
  if (!data || data.length === 0) return null;
  const maxVal = Math.max(...data.map((d) => d.value)) || 1;

  return (
    <div style={{ ...cardStyle }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>
        {title}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          height: 150,
        }}
      >
        {data.map((d) => (
          <div
            key={d.label}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontSize: 11,
            }}
          >
            <div
              style={{
                width: "60%",
                height: `${(d.value / maxVal) * 100}%`,
                borderRadius: 4,
                background: "#111",
              }}
            />
            <div style={{ marginTop: 4 }}>{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimpleBarChart;
