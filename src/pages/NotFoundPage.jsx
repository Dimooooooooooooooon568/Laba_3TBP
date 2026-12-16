import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="card not-found">
      <h2>404 — сторінку не знайдено</h2>
      <p><Link to="/">На головну</Link></p>
    </section>
  );
}
