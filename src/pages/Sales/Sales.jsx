// src/pages/Sales/Sales.jsx
import { useEffect, useState } from "react";
import { getSales } from "../../services/api.js";
import { normalizeSale } from "../../services/normalize.js";
import Modal from "../../components/Modal/Modal.jsx";
import { money } from "../../utils/money.js";

export default function Sales() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr("");
    getSales()
      .then((list) => alive && setRows(list.map(normalizeSale)))
      .catch(() => alive && setErr("Error al cargar compras"))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const showDetail = (s) => {
    setSel(s);
    setOpen(true);
  };

  if (loading) return <div className="container py-3">Cargando…</div>;
  if (err) return <div className="container py-3 text-danger">{err}</div>;
  if (!rows.length)
    return <div className="container py-3">Sin compras registradas.</div>;

  return (
    <div className="container py-3">
      <h5 className="mb-3">Registered Purchases</h5>

      <ul className="list-group">
        {rows.map((s) => (
          <li
            key={s.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center gap-3">
              {s.thumbnail && (
                <img
                  src={s.thumbnail}
                  alt={s.productTitle}
                  width="48"
                  height="48"
                  style={{ objectFit: "cover", borderRadius: 8 }}
                />
              )}
              <div>
                <strong>{s.productTitle}</strong>
                <div className="small text-muted">
                  {s.quantity} × {money(s.price)}
                </div>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="small text-muted">
                {new Date(s.date).toLocaleString()}
              </span>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => showDetail(s)}
              >
                Ver
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Detalle de compra"
      >
        {sel && (
          <div className="d-flex align-items-start gap-3">
            {sel.thumbnail && (
              <img
                src={sel.thumbnail}
                alt={sel.productTitle}
                width="72"
                height="72"
                style={{ objectFit: "cover", borderRadius: 8 }}
              />
            )}
            <div>
              <div className="mb-2">
                <strong>{sel.productTitle}</strong>
              </div>
              <div className="mb-1">Cantidad: {sel.quantity}</div>
              <div className="mb-1">Precio unitario: {money(sel.price)}</div>
              <div className="mb-1">
                Total: <strong>{money(sel.total)}</strong>
              </div>
              <div className="text-muted small">
                Fecha: {new Date(sel.date).toLocaleString()}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
