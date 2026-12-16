import { useState } from 'react';
import { Link } from 'react-router-dom';
import ResultSummary from './ResultSummary.jsx';
import FrequencyTable from './FrequencyTable.jsx';
import HighlightedText from './HighlightedText.jsx';
import { getFrequencyEntries, getStats } from '../utils/textAnalyzer.js';

// Детальний перегляд, пошук фрагмента, редагування та видалення запису історії
export default function HistoryDetails({ entry, onSave, onDelete }) {
  const [query, setQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(entry.text);
  const [error, setError] = useState('');

  const startEdit = () => { setDraft(entry.text); setError(''); setIsEditing(true); };

  const save = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!/^.{3,}$/s.test(text)) {
      setError('Текст повинен містити щонайменше 3 символи!');
      return;
    }
    onSave(entry.id, text, getStats(text));
    setIsEditing(false);
  };

  return (
    <>
      <ul className="meta-list">
        <li><strong>Дата:</strong> {entry.date}</li>
        <li><strong>ID:</strong> <small>{entry.id.slice(0, 8)}</small></li>
      </ul>

      <ResultSummary charCount={entry.charCount} wordCount={entry.wordCount} sentenceCount={entry.sentenceCount} />

      {isEditing ? (
        <form onSubmit={save} noValidate>
          <div className="form-group">
            <label htmlFor="edit-text">Редагування тексту:</label>
            <textarea
              id="edit-text"
              rows="6"
              value={draft}
              className={error ? 'invalid' : ''}
              onChange={(e) => { setDraft(e.target.value); setError(''); }}
            />
            <span className="error-message">{error}</span>
          </div>
          <div className="btn-row">
            <button type="submit" className="btn btn-primary">Зберегти зміни</button>
            <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>Скасувати</button>
          </div>
        </form>
      ) : (
        <>
          <div className="search-box">
            <label htmlFor="details-search">Пошук фрагмента у тексті:</label>
            <input
              id="details-search"
              type="text"
              placeholder="Введіть слово або підрядок..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <h3>Текст з підсвічуванням:</h3>
          <HighlightedText text={entry.text} query={query.trim()} />
          <h3>Частотний словник слів:</h3>
          <FrequencyTable entries={getFrequencyEntries(entry.text)} />

          <div className="btn-row" style={{ marginTop: '1rem' }}>
            <button type="button" className="btn btn-primary" onClick={startEdit}>Редагувати</button>
            <Link className="btn-link" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }} to="/" state={{ loadId: entry.id }}>
              Відкрити в аналізаторі
            </Link>
            <button type="button" className="btn btn-danger" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }} onClick={onDelete}>
              Видалити
            </button>
          </div>
        </>
      )}
    </>
  );
}
