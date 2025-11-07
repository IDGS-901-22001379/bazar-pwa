// src/pages/Home/Home.jsx
import { useEffect, useState } from "react";
import SearchBox from "../../components/SearchBox/SearchBox.jsx";
import { getItems } from "../../services/api.js";
import { normalizeProduct } from "../../services/normalize.js";
import ProductCard from "../../components/ProductCard/ProductCard.jsx";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // al entrar a Home carga la primera página de productos
  useEffect(() => {
    let alive = true;
    setLoading(true);
    getItems(undefined, 1, 20) // sin q → trae todos (página 1)
      .then((r) => {
        if (!alive) return;
        const data = r.data || {};
        const arr = Array.isArray(data) ? data : data.items || [];
        setItems(arr.map(normalizeProduct));
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="container py-4">
      <h4 className="mb-3">Bazar Online</h4>
      <SearchBox />

      <hr className="my-4" />
      <h6 className="mb-3">Todos los productos</h6>

      {loading && <div>Cargando…</div>}

      {!loading && (
        <div className="row g-3">
          {items.map((p) => (
            <div className="col-12" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
