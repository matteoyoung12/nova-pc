import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { CurrencyProvider } from "./context/CurrencyContext";
import "./styles.css";
import "./localization.css";
import "./ui-fixes.css";
import "./final-fixes.css";
import "./pc-image-fixes.css";
const root = document.getElementById("root");
if (!root) throw new Error("Не найден контейнер приложения.");

createRoot(root).render(
  <React.StrictMode>
    <CurrencyProvider>
      <App />
    </CurrencyProvider>
  </React.StrictMode>,
);
