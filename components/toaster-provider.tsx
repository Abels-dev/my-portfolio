"use client";

import { Toaster } from "react-hot-toast";

export function ToasterProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 3600,
        style: {
          borderRadius: "12px",
          border: "1px solid var(--border)",
          background: "var(--card)",
          color: "var(--text)",
          boxShadow: "var(--shadow)",
        },
        success: {
          iconTheme: {
            primary: "#39b56d",
            secondary: "#ffffff",
          },
        },
      }}
    />
  );
}
