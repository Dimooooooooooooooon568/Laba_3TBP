import { useParams, useNavigate, Link } from 'react-router-dom';
import HistoryDetails from '../components/HistoryDetails.jsx';

export default function DetailsPage({ history, onUpdate, onRemove }) {
  const { id } = useParams(); // параметр динамічного маршруту /history/:id
  const navigate = useNavigate();
  const entry = history.find((item) => item.id === id);

  if (!entry) {
    return (
      <section className="card not-found">
        <h2>Запис не знайдено</h2>
        <p>Запису з таким ідентифікатором немає в історії (можливо, його видалено).</p>
        <p><Link to="/">← Повернутися до аналізатора</Link></p>
      </section>
    );
  }

  const handleDelete = () => {
    onRemove(entry.id);
    navigate('/');
  };

  return (
    <section className="card">
      <p><Link to="/">← Назад до історії</Link></p>
      <h2>Деталі запису історії</h2>
      <HistoryDetails entry={entry} onSave={onUpdate} onDelete={handleDelete} />
    </section>
  );
}
