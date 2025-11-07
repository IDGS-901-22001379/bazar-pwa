// src/components/RatingStars/RatingStars.jsx
export default function RatingStars({ value = 0, max = 5 }) {
  const full = Math.floor(value);
  const empty = Math.max(0, max - full);
  return (
    <span aria-label={`Calificación ${value} de ${max}`}>
      {"★".repeat(full)}
      {"☆".repeat(empty)}
    </span>
  );
}
