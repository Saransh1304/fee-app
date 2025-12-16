// src/contexts/DataContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext();

const STORAGE_KEY = "feeApp_data_v1";

const defaultClasses = [
  { id: 1, name: "Class 10", section: "A", fee: 2500 },
  { id: 2, name: "Class 10", section: "B", fee: 2500 },
  { id: 3, name: "Class 9", section: "A", fee: 2000 },
];

const defaultStudents = [
  {
    id: 1,
    rollNo: "FIG-123",
    name: "Helena",
    cls: "Class 10",
    section: "A",
    pendingAmount: 2000,
    phone: "9999999999",
  },
  {
    id: 2,
    rollNo: "FIG-122",
    name: "Oscar",
    cls: "Class 10",
    section: "B",
    pendingAmount: 1500,
    phone: "8888888888",
  },
  {
    id: 3,
    rollNo: "FIG-121",
    name: "Daniel",
    cls: "Class 9",
    section: "A",
    pendingAmount: 1000,
    phone: "7777777777",
  },
];

// helper to safely load from storage
const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed || null;
  } catch (e) {
    console.error("Error reading fee app data from storage", e);
    return null;
  }
};

export const DataProvider = ({ children }) => {
  // Initialize from localStorage or fallback to defaults
  const initial = loadFromStorage();

  const [classes, setClasses] = useState(initial?.classes || defaultClasses);
  const [students, setStudents] = useState(
    initial?.students || defaultStudents
  );
  const [payments, setPayments] = useState(initial?.payments || []);

  // Whenever any of these change, persist to localStorage
  useEffect(() => {
    try {
      const toSave = { classes, students, payments };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.error("Error saving fee app data to storage", e);
    }
  }, [classes, students, payments]);

  const addClass = (cls) =>
    setClasses((prev) => [...prev, { id: Date.now(), ...cls }]);

  const addStudent = (student) =>
    setStudents((prev) => [
      ...prev,
      { id: Date.now(), pendingAmount: student.pendingAmount || 0, ...student },
    ]);

  const addPayment = (payment) => {
    setPayments((prev) => [...prev, { id: Date.now(), ...payment }]);
    setStudents((prev) =>
      prev.map((s) =>
        s.rollNo === payment.rollNo
          ? {
              ...s,
              pendingAmount: Math.max(
                0,
                (s.pendingAmount || 0) - payment.amount
              ),
            }
          : s
      )
    );
  };

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalPending = students.reduce(
    (sum, s) => sum + (s.pendingAmount || 0),
    0
  );

  return (
    <DataContext.Provider
      value={{
        classes,
        students,
        payments,
        addClass,
        addStudent,
        addPayment,
        totalRevenue,
        totalPending,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
