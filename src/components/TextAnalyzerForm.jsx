import { useState } from 'react';
import ResultSummary from './ResultSummary.jsx';
import { getStats } from '../utils/textAnalyzer.js';

// Форма введення тексту з аналізом у реальному часі.
// Текст (text) належить батьківській сторінці — форма керована через props.
export default function TextAnalyzerForm({ text, onTextChange, onSubmit, isEditing, onCancelEdit }) {
  const [error, setError] = useState('');
  const stats = getStats(text);

  const handleChange = (e) => {
    onTextChange(e.target.value);
    if (e.target.value.trim().length > 0) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^.{3,}$/s.test(text.trim())) {
      setError('Текст повинен містити щонайменше 3 символи!');
      return;
    }
    setError('');
    onSubmit(text.trim(), getStats(text.trim()));
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {isEditing && (
        <p className="editing-note">Режим редагування запису з історії: після збереження запис буде оновлено.</p>
      )}
      <div className="form-group">
        <label htmlFor="text-input">Введіть текст для аналізу:</label>
        <textarea
          id="text-input"
          rows="6"
          placeholder="Почніть вводити текст..."
          value={text}
          onChange={handleChange}
          className={error ? 'invalid' : ''}
        />
        <span className="error-message">{error}</span>
      </div>

      <ResultSummary {...stats} />

      <div className="btn-row">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Зберегти зміни' : 'Зберегти в історію'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Скасувати редагування
          </button>
        )}
      </div>
    </form>
  );
}
