import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { ConnectionStatus } from "./components/common/ConnectionStatus";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConnectionStatus />
    <App />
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
