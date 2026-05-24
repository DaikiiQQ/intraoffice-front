import React from "react";
import ReactDOM from "react-dom/client";
import Product from "@components/Product";
import "./main.css";

function App() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-600">Intraoffice Frontend</h1>
    </div>
  );
}

const rootElementoot = ReactDOM.createRoot(document.getElementById("root"));
rootElementoot.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
