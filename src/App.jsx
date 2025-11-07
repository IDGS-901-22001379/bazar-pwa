// src/App.jsx
import React from "react";
import AppRouter from "./routes/AppRouter.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <AppRouter />
    </>
  );
}
