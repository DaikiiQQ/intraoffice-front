import React from "react";
import ReactDOM from "react-dom/client";
import "./main.css";
import MainLayout from "./layouts/MainLayout";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Homes";

function App() {
  return (
    <MainLayout header={<Header />} content={<Home />} footer={<Footer />} />
  );
}

const root = document.getElementById("root") ?? document.createElement("div");
const rootElement = ReactDOM.createRoot(root);
rootElement.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
