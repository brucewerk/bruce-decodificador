import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import { ConnectionStatus } from "./components/common/ConnectionStatus";
import "./index.css";

// Registrar Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registrado com sucesso:", registration);
      })
      .catch((error) => {
        console.log("Erro ao registrar SW:", error);
      });
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConnectionStatus />
    <App />
    <Analytics />
    <Toaster
      position="bottom-right"
      reverseOrder={false}
      toastOptions={{
        duration: 2500,
        style: {
          background: "var(--panel)",
          color: "var(--text)",
          border: "1px solid var(--border)",
        },
      }}
    />
  </React.StrictMode>,
);
