// src/pages/DashboardPage.js
import React from "react";
import { useData } from "../contexts/DataContext";
import StatsCard from "../components/StatsCard";
import SimpleLineChart from "../components/SimpleLineChart";
import SimpleBarChart from "../components/SimpleBarChart";
import { cardStyle } from "../styles/ui";

const DashboardPage = () => {
  const { students, totalRevenue, totalPending } = useData();

  const totalStudents = students.length;

  const lineData = [
    { label: "Day 1", value: 1200 },
    { label: "Day 2", value: 1500 },
    { label: "Day 3", value: 1800 },
    { label: "Day 4", value: 1600 },
    { label: "Day 5", value: 2200 },
    { label: "Day 6", value: 2600 },
    { label: "Day 7", value: 3000 },
  ];

  const barData = [
    { label: "Mon", value: 5 },
    { label: "Tue", value: 8 },
    { label: "Wed", value: 3 },
    { label: "Thu", value: 10 },
    { label: "Fri", value: 7 },
  ];

  const defaulters = students
    .filter((s) => (s.pendingAmount || 0) > 0)
    .slice(0, 5);

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h2 style={{ fontSize: 24, fontWeight: 600 }}>Dashboard app</h2>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <StatsCard
          title="Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
          subtitle="+20% month over month (demo)"
        />
        <StatsCard
          title="Pending Fees"
          value={totalPending.toString()}
          subtitle="+33% month over month (demo)"
        />
        <StatsCard
          title="Total Students"
          value={totalStudents.toString()}
          subtitle="-8% month over month (demo)"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.2fr",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <SimpleLineChart data={lineData} />
        <div style={{ ...cardStyle }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            Defaulters
          </div>
          {defaulters.map((d) => (
            <div
              key={d.id}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "6px 0",
                borderBottom: "1px solid #f0f0f0",
                fontSize: 13,
              }}
            >
              <span>{d.name}</span>
              <span style={{ fontSize: 11, color: "#777" }}>
                Pending: ₹{d.pendingAmount} · {d.cls} {d.section}
              </span>
            </div>
          ))}
          {defaulters.length === 0 && (
            <div style={{ fontSize: 12, color: "#777" }}>
              No pending fees. 🎉
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1.3fr",
          gap: 16,
        }}
      >
        <div style={{ ...cardStyle }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              marginBottom: 8,
            }}
          >
            Sources
          </div>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 12,
            }}
          >
            <thead style={{ textAlign: "left", color: "#777" }}>
              <tr>
                <th style={{ paddingBottom: 4 }}>Source</th>
                <th>Sessions</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {["website.net", "app.android", "app.ios"].map((src, i) => (
                <tr key={src}>
                  <td style={{ padding: "4px 0" }}>{src}</td>
                  <td>4{i}31</td>
                  <td>{i % 2 === 0 ? "+8%" : "-5%"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SimpleBarChart title="Collections per day" data={barData} />
      </div>
    </div>
  );
};

export default DashboardPage;
