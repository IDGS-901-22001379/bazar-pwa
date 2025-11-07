// src/services/normalize.js
export function normalizeProduct(apiItem) {
  const imgs = (apiItem.images || [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((i) => i.url);

  return {
    id: apiItem.idProduct,
    title: apiItem.title,
    description: apiItem.description,
    price: apiItem.price,
    rating: apiItem.rating,
    stock: apiItem.stock,
    thumbnail: apiItem.thumbnail,
    images: imgs.length ? imgs : apiItem.thumbnail ? [apiItem.thumbnail] : [],
  };
}

export function normalizeSale(s) {
  const price = s.unitPrice ?? s.price ?? 0;
  const title =
    s.titleSnapshot ??
    s.productTitle ??
    s.productName ??
    s.product?.title ??
    `Producto #${s.idProduct ?? s.productId}`;

  const thumb =
    s.thumbnail ?? s.product?.thumbnail ?? s.product?.images?.[0]?.url ?? "";

  return {
    id: s.id ?? s.idSale ?? s.saleId ?? crypto.randomUUID(),
    productId: s.idProduct ?? s.productId ?? s.product?.idProduct,
    productTitle: title,
    quantity: s.quantity ?? s.qty ?? 1,
    price,
    total: s.totalAmount ?? s.total ?? price * (s.quantity ?? 1),
    date: s.createdAt ?? s.date ?? new Date().toISOString(),
    thumbnail: thumb,
  };
}
