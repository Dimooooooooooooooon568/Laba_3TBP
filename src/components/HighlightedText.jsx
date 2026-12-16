import { splitByQuery } from '../utils/textAnalyzer.js';

// Підсвічування збігів без dangerouslySetInnerHTML (безпечно щодо XSS)
export default function HighlightedText({ text, query }) {
  if (!text) return <div className="text-preview">Текст відсутній...</div>;
  const parts = splitByQuery(text, query);
  return (
    <div className="text-preview">
      {parts.map((part, i) => (i % 2 === 1 ? <mark key={i}>{part}</mark> : part))}
    </div>
  );
}
