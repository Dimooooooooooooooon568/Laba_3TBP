export default function FrequencyTable({ entries }) {
  return (
    <div className="dict-scroll">
      <table className="dict-table">
        <thead>
          <tr><th>Слово</th><th>Частота</th></tr>
        </thead>
        <tbody>
          {entries.length === 0 ? (
            <tr><td colSpan="2">Введіть текст для побудови словника</td></tr>
          ) : (
            entries.map(([word, count]) => (
              <tr key={word}><td>{word}</td><td>{count}</td></tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
