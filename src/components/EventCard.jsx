export default function EventCard({ title, date, place, category }) {
  return (
    <article className="card">
      <span className="pill">{category}</span>
      <h3 style={{ marginTop: 15 }}>{title}</h3>
      <p className="muted">{date}</p>
      <p>{place}</p>
    </article>
  );
}
