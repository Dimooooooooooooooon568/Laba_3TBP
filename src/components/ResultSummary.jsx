// Метрики тексту. Отримує готові значення через props.
export default function ResultSummary({ charCount, wordCount, sentenceCount }) {
  const items = [
    { label: 'Символів', value: charCount },
    { label: 'Слів', value: wordCount },
    { label: 'Речень', value: sentenceCount },
  ];
  return (
    <div className="stats-grid">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <span className="stat-value">{item.value}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
