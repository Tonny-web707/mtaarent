
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { PropertyProvider } from "./context/PropertyContext";
import { ThemeProvider } from "./context/ThemeContext";

import "./index.css";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <PropertyProvider>
          <App />
        </PropertyProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
