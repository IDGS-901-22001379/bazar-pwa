// src/App.jsx
import React from "react";
import AppRouter from "./routes/AppRouter.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import "./styles/global.css";

export default function App() {
  return (
    <>
      <Navbar />
      <AppRouter />
    </>
  );
}
