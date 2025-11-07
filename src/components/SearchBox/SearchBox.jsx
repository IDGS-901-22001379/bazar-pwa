// src/components/SearchBox/SearchBox.jsx
import { useState } from "react";
import { useNavigate, createSearchParams } from "react-router-dom";

export default function SearchBox() {
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const onSubmit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    nav({
      pathname: "/items",
      search: `?${createSearchParams({ search: q.trim() })}`,
    });
  };
  return (
    <form className="d-flex gap-2" onSubmit={onSubmit}>
      <input
        className="form-control"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar producto..."
      />
      <button className="btn btn-primary">Buscar</button>
    </form>
  );
}
