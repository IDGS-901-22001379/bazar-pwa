// src/components/Navbar/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-light bg-light px-3">
      <Link className="navbar-brand" to="/">
        Bazar Online
      </Link>
      <div className="d-flex gap-3">
        <Link to="/">Home</Link>
        <Link to="/sales">Sales</Link>
      </div>
    </nav>
  );
}
