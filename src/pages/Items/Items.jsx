// src/pages/Items/Items.jsx
import { useEffect, useState } from "react";
import useQueryParam from "../../hooks/useQueryParam.js";
import { getItems } from "../../services/api.js";
import { normalizeProduct } from "../../services/normalize.js";
import ProductCard from "../../components/ProductCard/ProductCard.jsx";

export default function Items() {
  const search = useQueryParam("search");
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!search) return;
    let alive = true;
    setLoading(true);
    setErr("");
    getItems(search)
      .then((r) => {
        if (!alive) return;
        const data = r.data || {};
        const arr = Array.isArray(data) ? data : data.items || [];
        setItems(arr.map(normalizeProduct));
        setTotal(data.total ?? arr.length);
      })
      .catch(() => alive && setErr("No se pudieron cargar los resultados"))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [search]);

  if (!search)
    return <div className="container py-3">Ingresa una búsqueda.</div>;
  if (loading) return <div className="container py-3">Cargando…</div>;
  if (err) return <div className="container py-3 text-danger">{err}</div>;

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="m-0">Resultados para “{search}”</h5>
        <span className="text-muted">{total} encontrados</span>
      </div>
      <div className="row g-3">
        {items.map((p) => (
          <div key={p.id} className="col-12">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
