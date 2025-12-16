// src/components/SimpleLineChart.js
import React from "react";
import { cardStyle } from "../styles/ui";

const SimpleLineChart = ({ data }) => {
  if (!data || data.length === 0) return null;
  const maxVal = Math.max(...data.map((d) => d.value)) || 1;
  const width = 400;
  const height = 160;
  const stepX = width / (data.length - 1 || 1);

  const points = data
    .map((d, i) => {
      const x = i * stepX;
      const y = height - (d.value / maxVal) * (height - 20);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div style={{ ...cardStyle, height: 230 }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Revenue</div>
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke="black"
          strokeWidth="2"
          points={points}
        />
        {data.map((d, i) => {
          const x = i * stepX;
          const y = height - (d.value / maxVal) * (height - 20);
          return <circle key={i} cx={x} cy={y} r={3} />;
        })}
      </svg>
      <div style={{ fontSize: 11, color: "#777", marginTop: 4 }}>
        Last 7 days (dummy data)
      </div>
    </div>
  );
};

export default SimpleLineChart;
