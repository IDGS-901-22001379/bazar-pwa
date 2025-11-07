// src/components/Navbar/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const IconHome = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" />
  </svg>
);

const IconCart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 18a2 2 0 102 2 2 2 0 00-2-2zm10 0a2 2 0 102 2 2 2 0 00-2-2zM7.16 14h9.45a2 2 0 001.74-1.03l3.24-5.88a1 1 0 00-.88-1.49H6.21L5.27 3H2v2h2l3.6 7.59-1.35 2.45A2 2 0 008 18h12v-2H8.42l.74-1.33z" />
  </svg>
);

export default function Navbar() {
  return (
    <header className="app-navbar">
      <nav
        className="container d-flex align-items-center justify-content-between py-2"
        role="navigation"
        aria-label="Main"
      >
        {/* Marca */}
        <NavLink to="/" className="brand">
          Bazar Online
        </NavLink>

        {/* Acciones */}
        <div className="nav-right d-flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active" : "")
            }
            aria-label="Ir a inicio"
          >
            <IconHome />
            Home
          </NavLink>

          <NavLink
            to="/sales"
            className={({ isActive }) =>
              "nav-link" + (isActive ? " active" : "")
            }
            aria-label="Ir a compras"
          >
            <IconCart />
            Compras
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
