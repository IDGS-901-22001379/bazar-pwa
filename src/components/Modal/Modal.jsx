// src/components/Modal/Modal.jsx
import { useEffect } from "react";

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
        className="bg-white rounded shadow p-3"
        style={{
          maxWidth: 420,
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
        <div className="text-end">
          <button className="btn btn-secondary" onClick={onClose}>
            Salir
          </button>
        </div>
      </div>
    </div>
  );
}
