// Чисті функції аналізу тексту (логіка з класу TextAnalyzer із ЛР №1)
const WORD_RE = /[a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9]+/g;

export function getCharCount(text) {
  return text.length;
}

export function getWordCount(text) {
  const words = text.trim().match(WORD_RE);
  return words ? words.length : 0;
}

export function getSentenceCount(text) {
  return text.trim().split(/[.!?]+/).filter((s) => s.trim()).length;
}

export function getStats(text) {
  return {
    charCount: getCharCount(text),
    wordCount: getWordCount(text),
    sentenceCount: getSentenceCount(text),
  };
}

// Частотний словник: масив [слово, кількість], відсортований за спаданням частоти
export function getFrequencyEntries(text) {
  const words = text.toLowerCase().match(WORD_RE);
  if (!words) return [];
  const map = {};
  words.forEach((w) => { map[w] = (map[w] || 0) + 1; });
  return Object.entries(map).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Розбиває текст на частини; непарні елементи — збіги із запитом
export function splitByQuery(text, query) {
  if (!query) return [text];
  return text.split(new RegExp(`(${escapeRegExp(query)})`, 'gi'));
}
