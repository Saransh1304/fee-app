// src/pages/StudentsPage.js
import React, { useMemo, useState } from "react";
import { useData } from "../contexts/DataContext";
import { inputStyle, cardStyle } from "../styles/ui";

const StudentsPage = () => {
  const { students, classes } = useData();
  const [selectedClass, setSelectedClass] = useState("");

  const classOptions = useMemo(
    () => [...new Set(classes.map((c) => c.name))],
    [classes]
  );

  const grouped = useMemo(() => {
    const result = {};
    const list = selectedClass
      ? students.filter((s) => s.cls === selectedClass)
      : students;

    list.forEach((s) => {
      const key = s.cls || "Unassigned";
      if (!result[key]) result[key] = [];
      result[key].push(s);
    });

    // sort by section and roll
    Object.keys(result).forEach((k) => {
      result[k].sort((a, b) => {
        if (a.section === b.section) return a.rollNo.localeCompare(b.rollNo);
        return (a.section || "").localeCompare(b.section || "");
      });
    });
    return result;
  }, [students, selectedClass]);

  const classKeys = Object.keys(grouped).sort();

  return (
    <div>
      <header
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>Students</h2>
          <p style={{ fontSize: 13, color: "#555" }}>
            View all students class wise.
          </p>
        </div>
        <select
          style={{ ...inputStyle,
            width: 180,
            height:80,
            padding: "4px 9px",
            fontSize: 12, }}
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="">All Classes</option>
          {classOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {classKeys.map((cls) => (
          <div key={cls} style={{ ...cardStyle }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 8,
              }}
            >
              {cls}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1.2fr 80px 80px 120px",
                fontSize: 12,
                padding: "6px 0",
                color: "#777",
                fontWeight: 600,
              }}
            >
              <div>Roll No</div>
              <div>Name</div>
              <div>Section</div>
              <div>Pending</div>
              <div>Contact</div>
            </div>
            {grouped[cls].map((s) => (
              <div
                key={s.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "100px 1.2fr 80px 80px 120px",
                  fontSize: 13,
                  padding: "6px 0",
                  borderTop: "1px solid #f0f0f0",
                }}
              >
                <div>{s.rollNo}</div>
                <div>{s.name}</div>
                <div>{s.section}</div>
                <div>₹{s.pendingAmount || 0}</div>
                <div style={{ fontSize: 11, color: "#777" }}>{s.phone || "-"}</div>
              </div>
            ))}
          </div>
        ))}
        {classKeys.length === 0 && (
          <div style={{ fontSize: 13, color: "#777" }}>No students found.</div>
        )}
      </div>
    </div>
  );
};

export default StudentsPage;
