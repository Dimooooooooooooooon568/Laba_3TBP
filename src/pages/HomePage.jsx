import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import TextAnalyzerForm from '../components/TextAnalyzerForm.jsx';
import HighlightedText from '../components/HighlightedText.jsx';
import FrequencyTable from '../components/FrequencyTable.jsx';
import HistoryList from '../components/HistoryList.jsx';
import { getFrequencyEntries, escapeRegExp } from '../utils/textAnalyzer.js';

export default function HomePage({ history, onAdd, onUpdate, onRemove }) {
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [historySearch, setHistorySearch] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  // «Відкрити в аналізаторі» зі сторінки деталей передає id через location.state
  useEffect(() => {
    const loadId = location.state?.loadId;
    if (!loadId) return;
    const entry = history.find((h) => h.id === loadId);
    if (entry) { setText(entry.text); setEditingId(entry.id); }
    navigate('.', { replace: true, state: null });
  }, [location.state]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = (cleanText, stats) => {
    if (editingId) {
      onUpdate(editingId, cleanText, stats);
      setEditingId(null);
    } else {
      onAdd(cleanText, stats);
    }
    setHistorySearch('');
  };

  const handleLoad = (entry) => { setText(entry.text); setEditingId(entry.id); };

  const handleRemove = (id) => {
    onRemove(id);
    if (editingId === id) setEditingId(null);
  };

  const cancelEdit = () => { setEditingId(null); setText(''); };

  const filteredHistory = historySearch.trim()
    ? history.filter((h) => new RegExp(escapeRegExp(historySearch.trim()), 'i').test(h.text))
    : history;

  return (
    <>
      <section className="analyzer-section card">
        <h2>Аналіз тексту в реальному часі</h2>
        <TextAnalyzerForm
          text={text}
          onTextChange={setText}
          onSubmit={handleSubmit}
          isEditing={Boolean(editingId)}
          onCancelEdit={cancelEdit}
        />
      </section>

      <section className="details-section card">
        <h2>Пошук та аналітика</h2>
        <div className="search-box">
          <label htmlFor="search-input">Пошук фрагмента у тексті:</label>
          <input
            type="text"
            id="search-input"
            placeholder="Введіть слово або підрядок..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <h3>Попередній перегляд з підсвічуванням:</h3>
        <HighlightedText text={text} query={search.trim()} />
        <h3>Частотний словник слів:</h3>
        <FrequencyTable entries={getFrequencyEntries(text)} />
      </section>

      <section className="history-section card">
        <h2>Історія аналізів</h2>
        <div className="search-box">
          <input
            type="text"
            placeholder="Пошук в історії..."
            aria-label="Пошук в історії"
            value={historySearch}
            onChange={(e) => setHistorySearch(e.target.value)}
          />
        </div>
        <HistoryList items={filteredHistory} onLoad={handleLoad} onRemove={handleRemove} />
      </section>
    </>
  );
}
