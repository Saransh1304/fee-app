// src/pages/HomePage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { primaryButtonStyle } from "../styles/ui";

const cardBase = {
  position: "relative",
  borderRadius: 18,
  overflow: "hidden",
  color: "#fff",
  cursor: "pointer",
  height: 180,
  display: "flex",
  alignItems: "flex-end",
  padding: 16,
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const HomePage = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Playlist 1",
      subtitle: "Search",
      description: "Find students and fees",
      route: "/students",
      bg: "url('https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress')",
    },
    {
      title: "Playlist 2",
      subtitle: "Dashboard",
      description: "Overview of revenue and dues",
      route: "/dashboard",
      bg: "url('https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress')",
    },
    {
      title: "Playlist 3",
      subtitle: "Add Student",
      description: "Enroll new students",
      route: "/add-student",
      bg: "url('https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress')",
    },
    {
      title: "Playlist 4",
      subtitle: "Manage Class",
      description: "Manage classes and fees",
      route: "/manage-classes",
      bg: "url('https://images.pexels.com/photos/1181371/pexels-photo-1181371.jpeg?auto=compress')",
    },
  ];

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>Home</h2>
          <p style={{ fontSize: 13, color: "#555" }}>Subheading</p>
        </div>
        <button
          style={{ ...primaryButtonStyle, borderRadius: 8, width: 180, height:80, 
            padding: "4px 9px",
            fontSize: 12,}}
          onClick={() => navigate("/fee-collection")}
        >
          Add Fees
        </button>
      </header>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <button style={{ ...primaryButtonStyle, borderRadius: 999 }}>Tab</button>
        <button
          style={{
            ...primaryButtonStyle,
            borderRadius: 999,
            background: "#f5f5f5",
            color: "#111",
          }}
        >
          Tab
        </button>
        <button
          style={{
            ...primaryButtonStyle,
            borderRadius: 999,
            background: "#f5f5f5",
            color: "#111",
          }}
        >
          Tab
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 16,
        }}
      >
        {cards.map((c) => (
          <div
            key={c.title}
            style={{ ...cardBase, backgroundImage: c.bg }}
            onClick={() => navigate(c.route)}
          >
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{c.title}</div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{c.subtitle}</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>{c.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
