import { Link } from 'react-router-dom';

// Список історії. Дані та обробники приходять через props.
export default function HistoryList({ items, onLoad, onRemove }) {
  if (items.length === 0) {
    return (
      <ul className="history-list">
        <li className="history-item">Записи відсутні</li>
      </ul>
    );
  }

  return (
    <ul className="history-list">
      {items.map((item) => {
        const short = item.text.length > 40 ? item.text.slice(0, 40) + '...' : item.text;
        return (
          <li className="history-item" key={item.id}>
            <div>
              <strong>"{short}"</strong>
              <br />
              <small>{item.date} | Слів: {item.wordCount}, Символів: {item.charCount}</small>
            </div>
            <div className="history-actions">
              <Link className="btn-link" to={`/history/${item.id}`}>Деталі</Link>
              <button type="button" className="btn btn-secondary" onClick={() => onLoad(item)}>Завантажити</button>
              <button type="button" className="btn btn-danger" onClick={() => onRemove(item.id)}>Видалити</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
