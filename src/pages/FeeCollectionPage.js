// src/pages/FeeCollectionPage.js
import React, { useState } from "react";
import { useData } from "../contexts/DataContext";
import { inputStyle, primaryButtonStyle, cardStyle } from "../styles/ui";

const FeeCollectionPage = () => {
  const { students, addPayment } = useData();
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    cls: "",
    section: "",
    amount: "",
    mode: "Cash",
    date: new Date().toISOString().slice(0, 10),
  });
  const [message, setMessage] = useState("");

  const handleFillFromStudent = (s) => {
    setForm((prev) => ({
      ...prev,
      rollNo: s.rollNo,
      name: s.name,
      cls: s.cls,
      section: s.section,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.rollNo || !amount) {
      setMessage("Roll No and amount are required.");
      return;
    }
    addPayment({
      rollNo: form.rollNo,
      name: form.name,
      cls: form.cls,
      section: form.section,
      amount,
      mode: form.mode,
      date: form.date,
    });
    setMessage("Fee deposited successfully.");
    setForm({ ...form, amount: "" });
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(filter.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <header
        style={{ marginBottom: 20, display: "flex", justifyContent: "space-between" }}
      >
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>Students</h2>
          <p style={{ fontSize: 13, color: "#555" }}>
            Fee collection and pending amounts
          </p>
        </div>
        <input
          style={{
            ...inputStyle,
            width: 180,
            height:80,
            padding: "4px 9px",
            fontSize: 12,
        }}
          placeholder="Search students"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 24,
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            ...cardStyle,
            padding: 0,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "90px 1.7fr 1fr 1fr 1fr 80px",
              background: "#fafafa",
              padding: "10px 12px",
              fontSize: 12,
              color: "#777",
              fontWeight: 600,
            }}
          >
            <div>Roll No</div>
            <div>Student</div>
            <div>Pending Amount</div>
            <div>Class</div>
            <div>Section</div>
            <div>More</div>
          </div>
          {filteredStudents.map((s) => (
            <div
              key={s.id}
              style={{
                display: "grid",
                gridTemplateColumns: "90px 1.7fr 1fr 1fr 1fr 80px",
                padding: "10px 12px",
                fontSize: 13,
                borderTop: "1px solid #f0f0f0",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => handleFillFromStudent(s)}
            >
              <div>{s.rollNo}</div>
              <div>{s.name}</div>
              <div>₹{s.pendingAmount ?? 0}</div>
              <div>{s.cls}</div>
              <div>{s.section}</div>
              <div style={{ textAlign: "right", color: "#999" }}>⋯</div>
            </div>
          ))}
          {filteredStudents.length === 0 && (
            <div style={{ padding: 16, fontSize: 13, color: "#777" }}>
              No students found.
            </div>
          )}
        </div>

        <div style={{ ...cardStyle }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
            Deposit Fee
          </h3>
          <p style={{ fontSize: 12, color: "#777", marginBottom: 16 }}>
            Select a student from the list or fill the details manually.
          </p>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 10 }}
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
              <input
                style={inputStyle}
                placeholder="Class"
                value={form.cls}
                onChange={(e) => setForm({ ...form, cls: e.target.value })}
              />
              <input
                style={inputStyle}
                placeholder="Section"
                value={form.section}
                onChange={(e) => setForm({ ...form, section: e.target.value })}
              />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input
                type="number"
                min="0"
                style={inputStyle}
                placeholder="Amount (₹)"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
              <input
                type="date"
                style={inputStyle}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            <select
              style={inputStyle}
              value={form.mode}
              onChange={(e) => setForm({ ...form, mode: e.target.value })}
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Bank Transfer</option>
            </select>

            <button type="submit" style={{ ...primaryButtonStyle, marginTop: 6 }}>
              Deposit Fee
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

export default FeeCollectionPage;
