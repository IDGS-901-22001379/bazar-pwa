// src/components/Modal/Modal.jsx
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Modal({ open, title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100"
      style={{ background: "rgba(0,0,0,.5)", zIndex: 1050 }}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="rounded shadow p-3"
        style={{
          background: "#e9f9ef", // verde claro
          border: "1px solid #bfe9cc",
          maxWidth: 460,
          width: "90%",
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h5 className="mb-3">{title}</h5>}

        <div className="mb-3">{children}</div>

        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-secondary" onClick={onClose}>
            Salir
          </button>
          <Link className="btn btn-outline-primary" to="/" onClick={onClose}>
            Home
          </Link>
          <Link className="btn btn-success" to="/sales" onClick={onClose}>
            Ver compras
          </Link>
        </div>
      </div>
    </div>
  );
}
