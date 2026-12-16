import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';

// Lazy Loading (додаткове завдання, варіант 6): кожна сторінка — окремий JS-чанк
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const DetailsPage = lazy(() => import('./pages/DetailsPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

export default function App() {
  // Єдине джерело даних: колекція записів історії в локальному стані (useState усередині хука)
  const [history, setHistory] = useLocalStorage('text_analyzer_history_react', []);

  const addEntry = (text, stats) => {
    const entry = {
      id: crypto.randomUUID(),
      text,
      ...stats,
      date: new Date().toLocaleString('uk-UA'),
    };
    setHistory((prev) => [entry, ...prev]);
    return entry;
  };

  const updateEntry = (id, text, stats) => {
    setHistory((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, text, ...stats, date: new Date().toLocaleString('uk-UA') + ' (ред.)' }
          : item
      )
    );
  };

  const removeEntry = (id) => setHistory((prev) => prev.filter((item) => item.id !== id));

  return (
    <>
      <Header />
      <main className="app-main">
        <Suspense fallback={<p className="loading">Завантаження сторінки…</p>}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  history={history}
                  onAdd={addEntry}
                  onUpdate={updateEntry}
                  onRemove={removeEntry}
                />
              }
            />
            <Route
              path="/history/:id"
              element={<DetailsPage history={history} onUpdate={updateEntry} onRemove={removeEntry} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
