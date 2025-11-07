// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "/",
  headers: { "Content-Type": "application/json" },
});

// LISTA (paginada o no)
export const getItems = (q, page = 1, pageSize = 20) => {
  const params = { page, pageSize };
  if (q && q.trim()) params.q = q.trim();
  return api.get("/api/Products", { params });
};
export const getItemById = (idProduct) => api.get(`/api/Products/${idProduct}`);

export const addSale = (payload) =>
  api.post("/api/Sales", payload, { validateStatus: () => true });

// GET sales: algunos backends devuelven {items:[]}, otros []
export const getSales = async () => {
  const r = await api.get("/api/Sales");
  const d = r.data ?? [];
  const list = Array.isArray(d) ? d : d.items ?? d.sales ?? d.result ?? [];
  return Array.isArray(list) ? list : [];
};

export default api;
