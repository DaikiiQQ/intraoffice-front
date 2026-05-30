import React from "react";
import ReactDOM from "react-dom/client";
import Product from "@components/Product";
import "./main.css";
import MainLayout from "./layouts/MainLayout";
import Header from "@components/Header";
import Footer from "@components/Footer";
import Home from "./pages/Homes";

function App() {
  return (
    <MainLayout header={<Header />} content={<Home />} footer={<Footer />} />
  );
}

const rootElementoot = ReactDOM.createRoot(document.getElementById("root"));
rootElementoot.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
