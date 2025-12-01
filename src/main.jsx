// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Bootstrap (npm)
import "bootstrap/dist/css/bootstrap.min.css";

// CSS sectorizado
import "./styles/reset.css";
import "./styles/layout.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
