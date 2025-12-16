// src/contexts/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const AUTH_KEY = "feeApp_auth";

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load auth state from localStorage on first render
  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.isAuthenticated === "boolean") {
          setIsAuthenticated(parsed.isAuthenticated);
        }
      }
    } catch (e) {
      console.error("Error reading auth from storage", e);
    }
  }, []);

  // Save auth state whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        AUTH_KEY,
        JSON.stringify({ isAuthenticated })
      );
    } catch (e) {
      console.error("Error saving auth to storage", e);
    }
  }, [isAuthenticated]);

  const login = (email, password) => {
    if (email && password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    // ❗ Don't clear other app data here, just auth
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
