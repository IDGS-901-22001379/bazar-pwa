// src/components/ProductCard/ProductCard.jsx
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const img = product.thumbnail || product.images?.[0];

  return (
    <div className="card product-card p-3">
      <div className="d-flex gap-3 align-items-start">
        {img && (
          <img
            src={img}
            alt={product.title}
            width="96"
            height="96"
            className="rounded"
            style={{ objectFit: "contain", background: "rgba(255,255,255,.6)" }}
          />
        )}

        <div className="flex-grow-1">
          <h6 className="mb-1">{product.title}</h6>
          <p className="mb-2 text-muted" style={{ lineHeight: 1.35 }}>
            {product.description}
          </p>
          <strong>${product.price}</strong>
        </div>

        <div className="d-flex align-items-center">
          <Link className="btn btn-primary btn-sm" to={`/item/${product.id}`}>
            Ver
          </Link>
        </div>
      </div>
    </div>
  );
}
