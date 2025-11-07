// src/pages/ItemDetail/ItemDetail.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getItemById, addSale } from "../../services/api.js";
import { normalizeProduct } from "../../services/normalize.js";
import ImageGallery from "../../components/ImageGallery/ImageGallery.jsx";
import RatingStars from "../../components/RatingStars/RatingStars.jsx";
import Modal from "../../components/Modal/Modal.jsx";
import { money } from "../../utils/money.js";

export default function ItemDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  // modal de confirmación de compra
  const [open, setOpen] = useState(false);
  const [lastSale, setLastSale] = useState(null);

  useEffect(() => {
    setLoading(true);
    getItemById(id)
      .then((r) => setP(normalizeProduct(r.data)))
      .finally(() => setLoading(false));
  }, [id]);

  const comprar = async () => {
    if (!p) return;
    setSaving(true);
    setMsg("");

    const payload = {
      idProduct: p.id,
      titleSnapshot: p.title,
      unitPrice: p.price,
      quantity: 1,
      thumbnail: p.thumbnail || p.images?.[0] || "",
    };

    try {
      const res = await addSale(payload); // validateStatus:true en api.js
      const ok =
        res.status === 201 ||
        res.status === 200 ||
        res.data === true ||
        res.data?.success === true;

      if (ok) {
        setMsg("Compra registrada");
        setLastSale({
          productTitle: p.title,
          quantity: 1,
          price: p.price,
          total: p.price * 1,
          thumbnail: payload.thumbnail,
          date: new Date().toISOString(),
        });
        setOpen(true); // abrir modal al comprar
      } else {
        setMsg(res.data?.message || res.data?.error || "No se pudo registrar");
      }
    } catch (e) {
      setMsg(e?.response?.data?.message || e?.message || "Error al registrar");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !p) return <div className="container py-3">Cargando…</div>;

  return (
    <div className="container py-3">
      <ImageGallery
        images={p.images?.length ? p.images : [p.thumbnail]}
        alt={p.title}
      />

      <h3 className="mb-1">{p.title}</h3>
      <div className="text-muted mb-2">
        <RatingStars value={p.rating} /> &middot; Stock: {p.stock}
      </div>
      <div className="mb-2">
        <strong>${p.price}</strong>
      </div>
      <p className="mb-3">{p.description}</p>

      <button className="btn btn-success" onClick={comprar} disabled={saving}>
        Comprar
      </button>
      {msg && <div className="mt-2">{msg}</div>}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Compra registrada"
      >
        {lastSale && (
          <div className="d-flex align-items-start gap-3">
            {lastSale.thumbnail && (
              <img
                src={lastSale.thumbnail}
                alt={lastSale.productTitle}
                width="72"
                height="72"
                style={{ objectFit: "cover", borderRadius: 8 }}
              />
            )}
            <div>
              <div className="mb-2">
                <strong>{lastSale.productTitle}</strong>
              </div>
              <div className="mb-1">Cantidad: {lastSale.quantity}</div>
              <div className="mb-1">
                Precio unitario: {money(lastSale.price)}
              </div>
              <div className="mb-1">
                Total: <strong>{money(lastSale.total)}</strong>
              </div>
              <div className="text-muted small">
                Fecha: {new Date(lastSale.date).toLocaleString()}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
