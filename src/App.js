// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { DataProvider } from "./contexts/DataContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./layout/AppLayout";

import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import FeeCollectionPage from "./pages/FeeCollectionPage";
import AddStudentPage from "./pages/AddStudentPage";
import ManageClassesPage from "./pages/ManageClassesPage";
import StudentsPage from "./pages/StudentsPage";

const App = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <Routes>
                      <Route path="/home" element={<HomePage />} />
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/fee-collection" element={<FeeCollectionPage />} />
                      <Route path="/students" element={<StudentsPage />} />
                      <Route path="/add-student" element={<AddStudentPage />} />
                      <Route path="/manage-classes" element={<ManageClassesPage />} />
                      <Route path="*" element={<Navigate to="/home" replace />} />
                    </Routes>
                  </AppLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
