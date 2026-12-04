import CategoryBadge from "./CategoryBadge.jsx";

export default function EventCard({ title, date, place, category }) {
  // TODO 2: замените временные значения на props
  return <article className="card">
    <CategoryBadge category={category} />
    <h3 style={{ marginTop: 15 }}>{title}</h3>
    <p className="muted">{date}</p>
    <p>{place}</p>
  </article>;
}
