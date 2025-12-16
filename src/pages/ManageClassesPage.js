// src/pages/ManageClassesPage.js
import React, { useState } from "react";
import { useData } from "../contexts/DataContext";
import { inputStyle, primaryButtonStyle, cardStyle } from "../styles/ui";

const ManageClassesPage = () => {
  const { classes, addClass } = useData();
  const [form, setForm] = useState({
    name: "",
    section: "",
    fee: "",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.section) {
      setMessage("Class and section are required.");
      return;
    }
    addClass({
      name: form.name,
      section: form.section,
      fee: Number(form.fee || 0),
    });
    setForm({ name: "", section: "", fee: "" });
    setMessage("Class added successfully.");
  };

  return (
    <div>
      <header style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600 }}>Manage Classes</h2>
        <p style={{ fontSize: 13, color: "#555" }}>
          Create new classes/sections and manage existing ones.
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: 24,
        }}
      >
        <div style={{ ...cardStyle }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
            Existing Classes
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr",
              padding: "8px 10px",
              background: "#fafafa",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <div>Class</div>
            <div>Section</div>
            <div>Fee (₹)</div>
          </div>
          {classes.map((c) => (
            <div
              key={`${c.id}`}
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 1fr 1fr",
                padding: "8px 10px",
                borderTop: "1px solid #f0f0f0",
                fontSize: 13,
              }}
            >
              <div>{c.name}</div>
              <div>{c.section}</div>
              <div>{c.fee}</div>
            </div>
          ))}
        </div>

        <div style={{ ...cardStyle }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
            Add New Class
          </h3>
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 10 }}
          >
            <input
              style={inputStyle}
              placeholder="Class (e.g. Class 8)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              style={inputStyle}
              placeholder="Section"
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
            />
            <input
              type="number"
              min="0"
              style={inputStyle}
              placeholder="Monthly Fee (₹)"
              value={form.fee}
              onChange={(e) => setForm({ ...form, fee: e.target.value })}
            />
            <button type="submit" style={primaryButtonStyle}>
              Add Class
            </button>
            {message && (
              <span style={{ fontSize: 12, color: "#0a7" }}>{message}</span>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ManageClassesPage;
