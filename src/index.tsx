import React from "react";
import ReactDOM from "react-dom/client"; // A importação foi alterada
import App from "./App";
import "./index.css";

// Use `createRoot` no lugar de `render` em React 18+
const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
