// src/components/ProductCard/ProductCard.jsx
import { Link } from "react-router-dom";
export default function ProductCard({ product }) {
  const img = product.thumbnail || product.images?.[0];
  return (
    <div className="card p-3">
      <div className="d-flex gap-3">
        {img && (
          <img
            src={img}
            alt={product.title}
            width="96"
            height="96"
            style={{ objectFit: "cover" }}
          />
        )}
        <div className="flex-grow-1">
          <h6 className="mb-1">{product.title}</h6>
          <p className="mb-1">{product.description}</p>
          <strong>${product.price}</strong>
        </div>
        <div className="d-flex align-items-center">
          <Link className="btn btn-outline-primary" to={`/item/${product.id}`}>
            Ver
          </Link>
        </div>
      </div>
    </div>
  );
}
