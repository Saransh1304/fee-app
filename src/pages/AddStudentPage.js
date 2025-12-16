// src/pages/AddStudentPage.js
import React, { useState, useMemo } from "react";
import { useData } from "../contexts/DataContext";
import { inputStyle, primaryButtonStyle, cardStyle } from "../styles/ui";

const AddStudentPage = () => {
  const { addStudent, classes } = useData();
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    cls: "",
    section: "",
    parentName: "",
    phone: "",
    pendingAmount: "",
  });
  const [message, setMessage] = useState("");

  const classOptions = useMemo(
    () => [...new Set(classes.map((c) => c.name))],
    [classes]
  );
  const sectionOptions = useMemo(
    () => [...new Set(classes.map((c) => c.section))],
    [classes]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.rollNo || !form.name) {
      setMessage("Roll No and Name are required.");
      return;
    }
    addStudent({
      rollNo: form.rollNo,
      name: form.name,
      cls: form.cls,
      section: form.section,
      parentName: form.parentName,
      phone: form.phone,
      pendingAmount: Number(form.pendingAmount || 0),
    });
    setForm({
      rollNo: "",
      name: "",
      cls: "",
      section: "",
      parentName: "",
      phone: "",
      pendingAmount: "",
    });
    setMessage("Student added successfully.");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <header style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600 }}>Add Student</h2>
        <p style={{ fontSize: 13, color: "#555" }}>
          Add a new student and assign them to a class/section.
        </p>
      </header>

      {/* CENTER THE FORM CARD */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start", // change to "center" if you want vertical centering too
        }}
      >
        <div style={{ ...cardStyle, maxWidth: 640, width: "100%" }}>
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input
                style={inputStyle}
                placeholder="Roll No"
                value={form.rollNo}
                onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
              />
              <input
                style={inputStyle}
                placeholder="Student Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <select
                style={inputStyle}
                value={form.cls}
                onChange={(e) => setForm({ ...form, cls: e.target.value })}
              >
                <option value="">Select Class</option>
                {classOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                style={inputStyle}
                value={form.section}
                onChange={(e) => setForm({ ...form, section: e.target.value })}
              >
                <option value="">Select Section</option>
                {sectionOptions.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input
                style={inputStyle}
                placeholder="Parent Name"
                value={form.parentName}
                onChange={(e) =>
                  setForm({ ...form, parentName: e.target.value })
                }
              />
              <input
                style={inputStyle}
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <input
              type="number"
              min="0"
              style={inputStyle}
              placeholder="Initial Pending Amount (₹)"
              value={form.pendingAmount}
              onChange={(e) =>
                setForm({ ...form, pendingAmount: e.target.value })
              }
            />

            <button type="submit" style={primaryButtonStyle}>
              Add Student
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

export default AddStudentPage;
