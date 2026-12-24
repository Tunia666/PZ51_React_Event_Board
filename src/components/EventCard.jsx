export default function EventCard({ title, date, place, category }) {
  // TODO 2: замените временные значения на props
  return (
    <article className="card">
      <span className="pill">{category}</span>
      <h3 style={{ marginTop: 15 }}>{title}</h3>
      <p className="muted">{date}</p>
      <p>{place}</p>
    </article>
  );
}
