// src/layout/AppLayout.js
import React from "react";
import Sidebar from "../components/Sidebar";

const AppLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          padding: "24px 32px",
          background: "white",
          fontFamily: "system-ui",
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default AppLayout;
