// src/routes/AppRouter.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home.jsx";
import Items from "../pages/Items/Items.jsx";
import ItemDetail from "../pages/ItemDetail/ItemDetail.jsx";
import Sales from "../pages/Sales/Sales.jsx";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/items" element={<Items />} />
      <Route path="/item/:id" element={<ItemDetail />} />
      <Route path="/sales" element={<Sales />} />
    </Routes>
  );
}
