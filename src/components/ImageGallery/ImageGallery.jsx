// src/components/ImageGallery/ImageGallery.jsx
import { useState } from "react";

export default function ImageGallery({ images = [], alt = "" }) {
  const [current, setCurrent] = useState(images[0]);

  if (!images.length) return null;

  return (
    <div className="mb-3">
      <div className="border rounded p-2 text-center mb-2">
        <img
          src={current}
          alt={alt}
          style={{ maxWidth: "100%", maxHeight: 320, objectFit: "contain" }}
        />
      </div>
      {images.length > 1 && (
        <div className="d-flex gap-2 flex-wrap">
          {images.map((src) => (
            <button
              key={src}
              type="button"
              className={`btn p-1 ${
                src === current ? "border-primary" : "border-0"
              }`}
              onClick={() => setCurrent(src)}
              style={{ background: "transparent" }}
              aria-label="Cambiar imagen"
            >
              <img
                src={src}
                alt=""
                width="72"
                height="72"
                style={{ objectFit: "cover", borderRadius: 6 }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
